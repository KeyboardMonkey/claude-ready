# claude-ready project installer for Windows (PowerShell 7 or Windows PowerShell 5.1).
# Copies the files under _REPO_\ into a repository, keeping the folder layout.
# A file that already exists in the repository is never overwritten: it is reported, and you merge it by hand.
# Usage: .\install.ps1 [-DryRun] -Repo <path to the repository>
#   -DryRun   show what would happen, change nothing
#   -Repo     the repository to install into. It is a named parameter: a bare path is refused.
# An argument that is not listed here stops the installer before anything is changed.
[CmdletBinding(PositionalBinding = $false)]
param([switch]$DryRun, [Parameter(Mandatory = $true)][string]$Repo)
$ErrorActionPreference = 'Stop'

$src = (Resolve-Path (Join-Path $PSScriptRoot '_REPO_')).Path
if (-not (Test-Path $Repo -PathType Container)) { Write-Host "not a folder: $Repo"; exit 2 }
$Repo = (Resolve-Path $Repo).Path

$installed = 0; $kept = 0
Get-ChildItem $src -Recurse -File -Force | Sort-Object FullName | ForEach-Object {
  $rel = $_.FullName.Substring($src.Length + 1)
  $to = Join-Path $Repo $rel
  if (Test-Path $to) {
    if ((Get-FileHash $_.FullName).Hash -eq (Get-FileHash $to).Hash) { return }
    Write-Host "kept:       $rel exists and differs. Compare it with $($_.FullName) and merge by hand."
    $script:kept++
    return
  }
  if ($DryRun) { Write-Host "would install: $rel"; return }
  $dir = Split-Path $to -Parent
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
  Copy-Item $_.FullName $to
  Write-Host "installed:  $rel"
  $script:installed++
}

if ($DryRun) {
  Write-Host "dry run: nothing was changed. $kept existing file(s) differ and would be kept."
  exit 0
}
Write-Host "done: $installed installed, $kept kept."
Write-Host 'next: fill in the <...> placeholders in AGENTS.md and docs\, replace the {{...}} identity placeholders, test a hook, and commit.'
