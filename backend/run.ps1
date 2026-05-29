$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

if (-not (Test-Path (Join-Path $root "node_modules"))) {
  throw "Backend dependencies are missing. Run npm install inside backend first."
}

npm.cmd start
