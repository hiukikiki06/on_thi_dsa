param(
    [Parameter(Mandatory = $true)]
    [string]$SourcePath
)

$ErrorActionPreference = 'Stop'
$compiler = 'C:\msys64\ucrt64\bin\g++.exe'
$source = (Resolve-Path -LiteralPath $SourcePath).Path
$directory = Split-Path -Parent $source
$baseName = [System.IO.Path]::GetFileNameWithoutExtension($source)
$executableName = "$baseName.exe"
$executable = Join-Path $directory $executableName
$inputFile = Join-Path $directory 'input.txt'
$outputFile = Join-Path $directory 'output.txt'

if (-not (Test-Path -LiteralPath $inputFile)) {
    New-Item -ItemType File -Path $inputFile | Out-Null
}
if (-not (Test-Path -LiteralPath $outputFile)) {
    New-Item -ItemType File -Path $outputFile | Out-Null
}

Push-Location -LiteralPath $directory
try {
    & $compiler -fdiagnostics-color=always -g "$baseName.cpp" -o $executableName
    if ($LASTEXITCODE -ne 0) {
        exit $LASTEXITCODE
    }

    $command = '""' + $executableName + '" < "input.txt" > "output.txt""'
    & $env:ComSpec /d /c $command
    exit $LASTEXITCODE
}
finally {
    Pop-Location
}
