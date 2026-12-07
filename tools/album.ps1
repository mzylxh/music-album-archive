param(
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]] $Arguments
)

$python = 'C:\Users\18368\.venvs\common-py310\Scripts\python.exe'
if (-not (Test-Path -LiteralPath $python)) {
  Write-Error "找不到项目共享 Python：$python"
  exit 1
}

& $python (Join-Path $PSScriptRoot 'album-archive\album_pipeline.py') @Arguments
exit $LASTEXITCODE
