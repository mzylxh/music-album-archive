Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$Host.UI.RawUI.WindowTitle = '唱片档案 · 自动生产线'
$Root = Split-Path -Parent $PSScriptRoot
$Wrapper = Join-Path $PSScriptRoot '唱片生产线.ps1'

# Windows PowerShell 5.1 may not inherit the Codex app PATH.
$codex = Get-Command codex -ErrorAction SilentlyContinue
if ($codex) {
    $env:ALBUM_CODEX = $codex.Source
} else {
    $package = Get-AppxPackage -Name 'OpenAI.Codex' -ErrorAction SilentlyContinue |
        Sort-Object Version -Descending |
        Select-Object -First 1
    if ($package) {
        $candidate = Join-Path $package.InstallLocation 'app\resources\codex.exe'
        if (Test-Path -LiteralPath $candidate) {
            $env:ALBUM_CODEX = $candidate
            $env:PATH = (Split-Path -Parent $candidate) + ';' + $env:PATH
        }
    }
    if (-not $env:ALBUM_CODEX) {
        $codexCandidate = Get-ChildItem -Path 'C:\Program Files\WindowsApps\OpenAI.Codex_*\app\resources\codex.exe' -ErrorAction SilentlyContinue |
            Sort-Object LastWriteTime -Descending |
            Select-Object -First 1
        if ($codexCandidate) {
            $env:ALBUM_CODEX = $codexCandidate.FullName
            $env:PATH = (Split-Path -Parent $codexCandidate.FullName) + ';' + $env:PATH
        }
    }
}

function Invoke-AlbumCommand {
    param([string[]]$CommandArgs)
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $Wrapper @CommandArgs
    if ($LASTEXITCODE -ne 0) {
        throw "命令失败，退出码：$LASTEXITCODE"
    }
}

function Read-Required {
    param([string]$Prompt)
    do {
        $value = (Read-Host $Prompt).Trim()
        if (-not $value) { Write-Host '这一项不能为空。' -ForegroundColor Yellow }
    } while (-not $value)
    return $value
}

function Read-Optional {
    param([string]$Prompt)
    return (Read-Host $Prompt).Trim()
}

function New-Album {
    Write-Host ''
    Write-Host '— 新建专辑 —' -ForegroundColor Cyan
    $artist = Read-Required '歌手／乐队：'
    $album = Read-Required '专辑名：'
    $year = Read-Optional '发行年份（可留空）：'
    $slug = Read-Optional '目录 slug（可留空，自动生成）：'
    Write-Host ''
    Write-Host "将创建：$artist《$album》" -ForegroundColor Gray
    $confirm = (Read-Host '确认开始？[Y/n]').Trim().ToLowerInvariant()
    if ($confirm -and $confirm -ne 'y' -and $confirm -ne 'yes') { Write-Host '已取消。' -ForegroundColor Yellow; return }
    $args = @('new', '-Artist', $artist, '-Album', $album)
    if ($year) { $args += @('-Year', $year) }
    if ($slug) { $args += @('-Slug', $slug) }
    Invoke-AlbumCommand $args
    Write-Host ''
    Write-Host '文字稿已生成。请编辑对应专辑目录下的 文字稿/文字稿.md，再回来选择“预览”。' -ForegroundColor Green
}

function Preview-Album {
    Write-Host ''
    Write-Host '— 预览专辑 —' -ForegroundColor Cyan
    $slug = Read-Required '专辑 slug：'
    Invoke-AlbumCommand @('preview', '-Slug', $slug)
    Write-Host ''
    Write-Host '页面已生成。若需要浏览器预览，请在另一个终端从项目根目录运行：' -ForegroundColor Gray
    Write-Host 'python -m http.server 8765 --bind 127.0.0.1' -ForegroundColor Gray
    Write-Host "然后访问 http://127.0.0.1:8765/专辑/$slug/网页/" -ForegroundColor Gray
}

function Rate-Album {
    Write-Host ''
    Write-Host '— 录入私人评分 —' -ForegroundColor Cyan
    $slug = Read-Required '专辑 slug：'
    Write-Host '八项顺序：重听意愿、情绪冲击、耐听度、专辑整体感、记忆点、新鲜与独特、场景陪伴、后劲。'
    $scores = Read-Required '输入 1–5 分，逗号、空格或点号分隔（例如 4,5,4,5,4,4,3,5）：'
    $summary = Read-Optional '作者评分总述（可留空）：'
    $args = @('rate', '-Slug', $slug, '--scores', $scores)
    if ($summary) { $args += @('--summary', $summary) } else { $args += @('--summary') }
    Invoke-AlbumCommand $args
}

function Publish-Album {
    Write-Host ''
    Write-Host '— 发布专辑 —' -ForegroundColor Cyan
    $slug = Read-Required '专辑 slug：'
    Write-Host '先执行发布前检查，不会提交或推送。'
    Invoke-AlbumCommand @('publish', '-Slug', $slug, '--dry-run')
    Write-Host ''
    $confirm = (Read-Host '检查通过后，正式提交并推送到 GitHub？输入 PUBLISH 继续').Trim()
    if ($confirm -ne 'PUBLISH') { Write-Host '已取消发布。' -ForegroundColor Yellow; return }
    Invoke-AlbumCommand @('publish', '-Slug', $slug, '--yes')
}

function Resume-Album {
    Write-Host ''
    Write-Host '— 继续未完成专辑 —' -ForegroundColor Cyan
    $slug = Read-Required '专辑 slug（Radiohead 草稿为 radiohead-ok-computer）：'
    Invoke-AlbumCommand @('resume', '-Slug', $slug)
}

function Show-Status {
    Write-Host ''
    Write-Host '--- 查看状态 ---' -ForegroundColor Cyan
    $slug = Read-Required '专辑 slug：'
    Invoke-AlbumCommand @('status', '-Slug', $slug)
}

$Host.UI.RawUI.WindowTitle = '唱片档案 · 自动生产线'
while ($true) {
    Write-Host ''
    Write-Host '========================================' -ForegroundColor DarkCyan
    Write-Host '          唱片档案 · 自动生产线' -ForegroundColor DarkCyan
    Write-Host '========================================' -ForegroundColor DarkCyan
    Write-Host '1  新建专辑（研究 + 生成文字稿）'
    Write-Host '2  预览已生成的专辑'
    Write-Host '3  录入私人评分'
    Write-Host '4  发布到 GitHub Pages'
    Write-Host '5  查看专辑状态'
    Write-Host '6  继续未完成专辑'
    Write-Host '0  退出'
    $choice = (Read-Host '选择操作').Trim()
    try {
        switch ($choice) {
            '1' { New-Album }
            '2' { Preview-Album }
            '3' { Rate-Album }
            '4' { Publish-Album }
            '5' { Show-Status }
            '6' { Resume-Album }
            '0' { break }
            default { Write-Host '请输入 0–5。' -ForegroundColor Yellow }
        }
    } catch {
        Write-Host ('错误：' + $_.Exception.Message) -ForegroundColor Red
        Write-Host '本次操作没有继续。修正好输入或网络后可以重新选择。' -ForegroundColor Yellow
    }
    if ($choice -eq '0') { break }
}
