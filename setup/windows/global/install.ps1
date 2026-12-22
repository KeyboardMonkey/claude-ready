# claude-ready global installer for Windows (PowerShell 7 or Windows PowerShell 5.1).
# Copies the files under Users\_USER_\ into your profile folder ($env:USERPROFILE) and writes your own
# commit identity and signature into the rules.
# Existing files that differ are backed up as <file>.bak.<timestamp> first.
# Usage: .\install.ps1 [-DryRun] [-Name <git user>] [-Email <noreply address>] [-Signature <text>]
#   -DryRun      show what would happen, change nothing
#   -Name        the user name for commits, for example your GitHub user name
#   -Email       the address for commits: your GitHub noreply address, ID+USERNAME@users.noreply.github.com
#   -Signature   optional line that signs generated files, for example "Your Name | your-site.example"
# Values that are not given are asked for.
param([switch]$DryRun, [string]$Name = '', [string]$Email = '', [string]$Signature = $null)
$ErrorActionPreference = 'Stop'

$src = Join-Path $PSScriptRoot 'Users\_USER_'
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$script:settingsBackedUp = $false

if (-not $DryRun -and [Environment]::UserInteractive) {
  if (-not $Name) { $Name = Read-Host 'User name for commits (your GitHub user name)' }
  if (-not $Email) { $Email = Read-Host 'Address for commits (GitHub noreply, ID+USERNAME@users.noreply.github.com)' }
  if ($null -eq $Signature) { $Signature = Read-Host 'Signature for generated files (empty for none)' }
}
if ($Email -and ($Email -notlike '*@users.noreply.github.com')) {
  Write-Host "note: $Email is not a GitHub noreply address. The attribution hook blocks commits from other addresses unless CLAUDE_ALLOW_ANY_EMAIL=1 is set."
}

function Copy-Item-Safe([string]$From, [string]$To) {
  if ($DryRun) { Write-Host "would install: $To"; return }
  $dir = Split-Path $To -Parent
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
  if ((Test-Path $To) -and ((Get-FileHash $From).Hash -ne (Get-FileHash $To).Hash)) {
    Copy-Item $To "$To.bak.$stamp"
    Write-Host "backed up:  $To -> $To.bak.$stamp"
    if ($To -like '*settings.json') { $script:settingsBackedUp = $true }
  }
  Copy-Item $From $To -Force
  Write-Host "installed:  $To"
}

# Writes the identity into a copied rules file. A value that was not given stays a placeholder,
# and the rules tell the agent to ask for it.
function Set-Identity([string]$File) {
  if ($DryRun) { return }
  $text = [IO.File]::ReadAllText($File)
  if ($Name) { $text = $text.Replace('{{GIT_NAME}}', $Name) }
  if ($Email) { $text = $text.Replace('{{GIT_EMAIL}}', $Email) }
  if ($Signature) {
    $b64 = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($Signature))
    $text = $text.Replace('{{SIGNATURE}}', $Signature).Replace('{{SIGNATURE_B64}}', $b64)
  }
  [IO.File]::WriteAllText($File, $text, (New-Object Text.UTF8Encoding $false))
}

$home_ = $env:USERPROFILE
Copy-Item-Safe "$src\.claude\CLAUDE.md"     "$home_\.claude\CLAUDE.md"
Copy-Item-Safe "$src\.claude\AGENTS.md"     "$home_\.claude\AGENTS.md"
Copy-Item-Safe "$src\.claude\settings.json" "$home_\.claude\settings.json"
Copy-Item-Safe "$src\.codex\AGENTS.md"      "$home_\.codex\AGENTS.md"
Set-Identity "$home_\.claude\AGENTS.md"
Set-Identity "$home_\.codex\AGENTS.md"
Get-ChildItem "$src\.claude\hooks\*.ps1" | ForEach-Object {
  Copy-Item-Safe $_.FullName "$home_\.claude\hooks\$($_.Name)"
}

if (-not $DryRun -and (Select-String -Path "$home_\.claude\AGENTS.md" -Pattern '{{' -SimpleMatch -Quiet)) {
  Write-Host 'note: some identity values were not given. They stay as {{placeholders}} in .claude\AGENTS.md, and the agent will ask for them. Run the installer again with -Name, -Email and -Signature to set them.'
}
if ($script:settingsBackedUp) {
  Write-Host 'note: your previous settings.json was replaced. Copy any keys you still need from the .bak file.'
}
Write-Host 'done. Start a new Claude Code session and run /hooks to confirm the three hooks are listed (two PreToolUse, one UserPromptSubmit).'
