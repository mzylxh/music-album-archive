param(
  [string]$Root = (Split-Path -Parent $PSScriptRoot),
  [int]$MaxCover = 1200,
  [int]$MaxArtist = 1800,
  [int]$MaxThumb = 500,
  [int]$CoverThresholdKB = 350,
  [int]$ArtistThresholdKB = 300,
  [int]$ThumbThresholdKB = 90
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$ffmpeg = Get-Command ffmpeg -ErrorAction Stop
$rootPath = (Resolve-Path -LiteralPath $Root).Path
$results = New-Object System.Collections.Generic.List[object]

function Get-NormalizedPath([string]$base, [string]$path) {
  return [System.IO.Path]::GetFullPath((Join-Path $base ($path -replace '/', '\')))
}

$images = Get-ChildItem -LiteralPath $rootPath -Recurse -File | Where-Object {
  $_.Extension -match '^\.(jpg|jpeg|png)$' -and
  $_.FullName -notmatch '\\\.git\\' -and
  $_.FullName -notmatch '\\tests\\\.tmp\\' -and
  $_.Name -notmatch '\.(compressed|optimized)\.'
}

foreach ($file in $images) {
  $name = $file.Name.ToLowerInvariant()
  $extension = $file.Extension.ToLowerInvariant()
  if ($name -match 'cover') {
    $maxEdge = $MaxCover
    $quality = '3'
    $threshold = $CoverThresholdKB * 1KB
  } elseif ($name -match 'artist|band|portrait') {
    $maxEdge = $MaxArtist
    $quality = '3'
    $threshold = $ArtistThresholdKB * 1KB
  } else {
    $maxEdge = $MaxThumb
    $quality = '4'
    $threshold = $ThumbThresholdKB * 1KB
  }

  $oldBytes = $file.Length
  try {
    $image = [System.Drawing.Image]::FromFile($file.FullName)
    try { $width = $image.Width; $height = $image.Height } finally { $image.Dispose() }
  } catch {
    Write-Warning "跳过无法读取的图片：$($file.FullName)"
    continue
  }

  if ($width -le $maxEdge -and $height -le $maxEdge -and $oldBytes -le $threshold) {
    continue
  }

  $tempPath = Join-Path $file.DirectoryName ('.optimized-' + [guid]::NewGuid().ToString('N') + $extension)
  $scale = "scale='min($maxEdge,iw)':'min($maxEdge,ih)':force_original_aspect_ratio=decrease"
  $arguments = @('-y', '-loglevel', 'error', '-i', $file.FullName, '-vf', $scale, '-map_metadata', '-1', '-frames:v', '1')
  if ($extension -in @('.jpg', '.jpeg')) {
    $arguments += @('-q:v', $quality)
  } else {
    $arguments += @('-compression_level', '9')
  }
  $arguments += $tempPath

  try {
    & $ffmpeg.Source @arguments
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $tempPath)) {
      throw "ffmpeg 退出码 $LASTEXITCODE"
    }
    $newBytes = (Get-Item -LiteralPath $tempPath).Length
    if ($newBytes -lt ($oldBytes * 0.98)) {
      Move-Item -LiteralPath $tempPath -Destination $file.FullName -Force
      $image = [System.Drawing.Image]::FromFile($file.FullName)
      try { $newWidth = $image.Width; $newHeight = $image.Height } finally { $image.Dispose() }
      $results.Add([pscustomobject]@{
        Path = $file.FullName.Substring($rootPath.Length + 1)
        OldKB = [math]::Round($oldBytes / 1KB, 1)
        NewKB = [math]::Round($newBytes / 1KB, 1)
        Width = $newWidth
        Height = $newHeight
      })
      Write-Output ("优化 {0}: {1:N1} KB -> {2:N1} KB ({3}x{4})" -f $file.FullName.Substring($rootPath.Length + 1), ($oldBytes / 1KB), ($newBytes / 1KB), $newWidth, $newHeight)
    } else {
      if (Test-Path -LiteralPath $tempPath) { [System.IO.File]::Delete($tempPath) }
    }
  } catch {
    if (Test-Path -LiteralPath $tempPath) { [System.IO.File]::Delete($tempPath) }
    Write-Warning "优化失败，保留原图：$($file.FullName) - $($_.Exception.Message)"
  }
}

$manifestFiles = Get-ChildItem -LiteralPath $rootPath -Recurse -File -Filter 'manifest.json' | Where-Object {
  $_.FullName -match '\\assets\\manifest\.json$' -and
  $_.FullName -notmatch '\\tests\\\.tmp\\'
}
foreach ($manifestFile in $manifestFiles) {
  if (-not (Test-Path -LiteralPath $manifestFile.FullName)) { continue }
  $albumDir = Split-Path -Parent (Split-Path -Parent $manifestFile.FullName)
  $manifestText = [System.IO.File]::ReadAllText($manifestFile.FullName, [System.Text.UTF8Encoding]::new($false))
  $manifest = $manifestText | ConvertFrom-Json
  $assets = @()
  if ($manifest.cover) { $assets += $manifest.cover }
  if ($manifest.artist) { $assets += $manifest.artist }
  if ($manifest.discography) { $assets += $manifest.discography }
  $changed = $false
  foreach ($asset in $assets) {
    if (-not $asset.path) { continue }
    $assetPath = Get-NormalizedPath $albumDir $asset.path
    if (-not (Test-Path -LiteralPath $assetPath)) { continue }
    $image = [System.Drawing.Image]::FromFile($assetPath)
    try {
      if ($asset.width -ne $image.Width) { $asset | Add-Member -NotePropertyName width -NotePropertyValue $image.Width -Force; $changed = $true }
      if ($asset.height -ne $image.Height) { $asset | Add-Member -NotePropertyName height -NotePropertyValue $image.Height -Force; $changed = $true }
    } finally {
      $image.Dispose()
    }
  }
  if ($changed) {
    [string]$manifestJson = $manifest | ConvertTo-Json -Depth 20
    [System.IO.File]::WriteAllText($manifestFile.FullName, $manifestJson + [Environment]::NewLine, [System.Text.UTF8Encoding]::new($false))
  }
}

$htmlFiles = Get-ChildItem -LiteralPath $rootPath -Recurse -File -Filter '*.html' | Where-Object {
  $_.FullName -notmatch '\\\.git\\' -and
  $_.FullName -notmatch '\\tests\\\.tmp\\'
}
$imageSrcPattern = '(?i)src="([^"]+\.(?:jpg|jpeg|png))(?:\?v=[^"]*)?"'
foreach ($htmlFile in $htmlFiles) {
  if (-not (Test-Path -LiteralPath $htmlFile.FullName)) { continue }
  $html = [System.IO.File]::ReadAllText($htmlFile.FullName)
  $updated = [regex]::Replace($html, $imageSrcPattern, {
    param($match)
    $src = $match.Groups[1].Value
    if ($src -match '^(https?:|data:)') { return $match.Value }
    $relative = [uri]::UnescapeDataString($src)
    $assetPath = [System.IO.Path]::GetFullPath((Join-Path $htmlFile.DirectoryName ($relative -replace '/', '\')))
    if (-not (Test-Path -LiteralPath $assetPath)) { return $match.Value }
    $version = (Get-FileHash -LiteralPath $assetPath -Algorithm SHA256).Hash.Substring(0, 12).ToLowerInvariant()
    return 'src="' + $src + '?v=' + $version + '"'
  })
  if ($updated -ne $html) {
    [System.IO.File]::WriteAllText($htmlFile.FullName, $updated, [System.Text.UTF8Encoding]::new($false))
  }
}

$totalOld = [double](($results | Measure-Object OldKB -Sum).Sum)
$totalNew = [double](($results | Measure-Object NewKB -Sum).Sum)
Write-Output ("完成：优化 {0} 张图片，{1:N1} KB -> {2:N1} KB，节省 {3:N1} KB。" -f $results.Count, $totalOld, $totalNew, ($totalOld - $totalNew))

exit 0
