param(
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]] $Arguments
)

$python = 'C:\Users\18368\.venvs\common-py310\Scripts\python.exe'
if (-not (Test-Path -LiteralPath $python)) {
  Write-Error "找不到项目共享 Python：$python"
  exit 1
}

if ($Arguments.Count -gt 0 -and $Arguments[0] -in @('preview', 'publish')) {
  $optimizer = Join-Path $PSScriptRoot 'optimize-images.ps1'
  if (Test-Path -LiteralPath $optimizer) {
    & $optimizer
    if ($LASTEXITCODE -ne 0) {
      Write-Error "图片优化失败，已停止构建。"
      exit $LASTEXITCODE
    }
  }
}

& $python (Join-Path $PSScriptRoot 'album-archive\album_pipeline.py') @Arguments
exit $LASTEXITCODE
