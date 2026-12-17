param(
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]] $Arguments
)

$ErrorActionPreference = 'Stop'
$python = 'C:\Users\18368\.venvs\common-py310\Scripts\python.exe'
if (-not (Test-Path -LiteralPath $python)) {
  [Console]::Error.WriteLine("错误：找不到项目共享 Python：$python")
  exit 1
}

if ($Arguments.Count -gt 0 -and $Arguments[0] -in @('preview', 'publish')) {
  $optimizer = Join-Path $PSScriptRoot 'optimize-images.ps1'
  if (Test-Path -LiteralPath $optimizer) {
    try {
      & $optimizer
      if (-not $? -or $LASTEXITCODE -ne 0) {
        throw "图片优化脚本退出码 $LASTEXITCODE"
      }
    } catch {
      [Console]::Error.WriteLine("错误：图片优化失败，已停止构建。$($_.Exception.Message)")
      exit 1
    }
  }
}

& $python (Join-Path $PSScriptRoot 'album-archive\album_pipeline.py') @Arguments
exit $LASTEXITCODE
