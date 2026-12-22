# claude-ready global installer for Windows (PowerShell 7 or Windows PowerShell 5.1).
# Copies the files under Users\_USER_\ into your profile folder ($env:USERPROFILE) and writes your own
# commit identity and signature into the rules.
# It never replaces your own settings without saying so:
#   settings.json   an existing file is kept as it is. The kit's version is written beside it as
#                   settings.claude-ready.json, for you to merge. -ReplaceSettings replaces it, with a backup.
#   CLAUDE.md       an existing file keeps your text. The kit's text is added below it once, with a backup.
#   other files     an existing file that differs is backed up as <file>.bak.<timestamp> and replaced.
# Usage: .\install.ps1 [-DryRun] [-Name <git user>] [-Email <noreply address>] [-Signature <text>] [-ReplaceSettings]
#   -DryRun            show for each file what would happen, change nothing
#   -Name              the user name for commits, for example your GitHub user name
#   -Email             the address for commits: your GitHub noreply address, ID+USERNAME@users.noreply.github.com
#   -Signature         optional line that signs generated files, for example "Your Name | your-site.example".
#                      An empty text ("") records that you want no signature.
#   -ReplaceSettings   replace an existing settings.json with the kit's version and keep a backup
# Values that are not given are asked for.
# An argument that is not listed here stops the installer before anything is changed.
[CmdletBinding(PositionalBinding = $false)]
param([switch]$DryRun, [string]$Name = '', [string]$Email = '', [string]$Signature = '', [switch]$ReplaceSettings)
$ErrorActionPreference = 'Stop'

$src = Join-Path $PSScriptRoot 'Users\_USER_'
$home_ = $env:USERPROFILE
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$utf8 = New-Object Text.UTF8Encoding $false
$marker = '<!-- claude-ready: the text below this line was added by the claude-ready installer -->'
$noSignature = 'No signature is set: do not sign files and do not ask again.'
$signatureSet = $PSBoundParameters.ContainsKey('Signature')
$script:settingsKept = $false

if (-not $DryRun -and [Environment]::UserInteractive) {
  if (-not $Name) { $Name = Read-Host 'User name for commits (your GitHub user name)' }
  if (-not $Email) { $Email = Read-Host 'Address for commits (GitHub noreply, ID+USERNAME@users.noreply.github.com)' }
  if (-not $signatureSet) {
    $Signature = Read-Host 'Signature for generated files (empty for none)'
    $signatureSet = $true
  }
}
if ($Email -and ($Email -notlike '*@users.noreply.github.com')) {
  Write-Host "note: $Email is not a GitHub noreply address. The attribution hook blocks commits from other addresses unless CLAUDE_ALLOW_ANY_EMAIL=1 is set."
}

function Read-Text([string]$Path) { return [IO.File]::ReadAllText($Path) }
function Write-Text([string]$Path, [string]$Text) { [IO.File]::WriteAllText($Path, $Text, $utf8) }

# Keeps a copy of a file beside it. An earlier backup is never overwritten.
function Backup-File([string]$Path) {
  $to = "$Path.bak.$stamp"
  $n = 1
  while (Test-Path -LiteralPath $to) { $n++; $to = "$Path.bak.$stamp.$n" }
  Copy-Item -LiteralPath $Path -Destination $to
  Write-Host "backed up:  $Path -> $to"
}

# Writes a text to a file. A file that exists and differs is backed up first.
function Install-Text([string]$To, [string]$Text) {
  if (Test-Path -LiteralPath $To) {
    if ((Read-Text $To) -ceq $Text) { Write-Host "unchanged:  $To"; return }
    if ($DryRun) { Write-Host "would replace (backup kept): $To"; return }
    Backup-File $To
    Write-Text $To $Text
    Write-Host "replaced:   $To"
    return
  }
  if ($DryRun) { Write-Host "would install: $To"; return }
  $dir = Split-Path $To -Parent
  if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
  Write-Text $To $Text
  Write-Host "installed:  $To"
}

# Returns the text of a rules file with the identity written into it. A value that was not given stays a
# placeholder, and the rules tell the agent to ask for it. A signature given as an empty text puts one
# sentence in place of the signature rules, so that no session asks again.
function Get-Rules([string]$File) {
  $text = Read-Text $File
  if ($Name) { $text = $text.Replace('{{GIT_NAME}}', $Name) }
  if ($Email) { $text = $text.Replace('{{GIT_EMAIL}}', $Email) }
  if ($Signature) {
    $b64 = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($Signature))
    $text = $text.Replace('{{SIGNATURE}}', $Signature).Replace('{{SIGNATURE_B64}}', $b64)
  } elseif ($signatureSet) {
    $start = $text.IndexOf('### Signature', [StringComparison]::Ordinal)
    $end = -1
    if ($start -ge 0) { $end = $text.IndexOf("`n## 6. ", $start, [StringComparison]::Ordinal) }
    if ($end -gt $start) {
      $nl = "`n"
      if ($text[$end - 1] -eq "`r") { $nl = "`r`n"; $end-- }
      $text = $text.Substring(0, $start) + '### Signature' + $nl + $nl + $noSignature + $nl + $text.Substring($end)
    }
  }
  return $text
}

# settings.json: a file of your own is never replaced unless -ReplaceSettings was given.
function Install-Settings {
  $to = Join-Path $home_ '.claude\settings.json'
  $side = Join-Path $home_ '.claude\settings.claude-ready.json'
  $kit = Read-Text (Join-Path $src '.claude\settings.json')
  if (-not (Test-Path -LiteralPath $to) -or $ReplaceSettings) { Install-Text $to $kit; return }
  if ((Read-Text $to) -ceq $kit) { Write-Host "unchanged:  $to"; return }
  if ($DryRun) { Write-Host "would keep yours and write settings.claude-ready.json: $to"; return }
  Write-Text $side $kit
  $script:settingsKept = $true
  Write-Host "kept:       $to is your own file and was not changed. The kit's settings are beside it: $side"
  Write-Host 'merge:      add the keys of settings.claude-ready.json that your settings.json lacks (attribution, the permission entries, the three hooks). Never remove a key you already have.'
}

# CLAUDE.md: your own text stays, and the kit's text is added below it once.
function Install-ClaudeMd {
  $to = Join-Path $home_ '.claude\CLAUDE.md'
  $kit = Read-Text (Join-Path $src '.claude\CLAUDE.md')
  if (-not (Test-Path -LiteralPath $to)) { Install-Text $to $kit; return }
  $mine = Read-Text $to
  if ($mine -ceq $kit) { Write-Host "unchanged:  $to"; return }
  # The kit's text was added on an earlier run.
  if ($mine.Contains($marker)) { Write-Host "unchanged:  $to"; return }
  # The file is an earlier version of the kit's own file: it begins with the kit's title line.
  $firstMine = ($mine -split "`r?`n", 2)[0]
  $firstKit = ($kit -split "`r?`n", 2)[0]
  if ($firstMine -ceq $firstKit) { Install-Text $to $kit; return }
  if ($DryRun) { Write-Host "would append to yours (backup kept): $to"; return }
  Backup-File $to
  $nl = "`n"
  if ($kit.Contains("`r`n")) { $nl = "`r`n" }
  if (-not $mine.EndsWith("`n")) { $mine = $mine + $nl }
  Write-Text $to ($mine + $nl + $marker + $nl + $nl + $kit)
  Write-Host "appended:   $to keeps your text. The kit's text was added below it."
}

Install-ClaudeMd
$agents = Get-Rules (Join-Path $src '.claude\AGENTS.md')
Install-Text (Join-Path $home_ '.claude\AGENTS.md') $agents
Install-Settings
Install-Text (Join-Path $home_ '.codex\AGENTS.md') (Get-Rules (Join-Path $src '.codex\AGENTS.md'))
Get-ChildItem (Join-Path $src '.claude\hooks\*.ps1') | ForEach-Object {
  Install-Text (Join-Path $home_ ".claude\hooks\$($_.Name)") (Read-Text $_.FullName)
}

if ($DryRun) {
  Write-Host 'dry run: nothing was changed. Run the installer again without -DryRun to install.'
  exit 0
}
if ($agents.Contains('{{')) {
  Write-Host 'note: some identity values were not given. They stay as {{placeholders}} in .claude\AGENTS.md, and the agent will ask for them. Run the installer again with -Name, -Email and -Signature to set them.'
}
if ($script:settingsKept) {
  Write-Host 'done. The three hooks work once your settings.json holds them. After the merge, start a new Claude Code session and run /hooks to confirm that they are listed (two PreToolUse, one UserPromptSubmit).'
} else {
  Write-Host 'done. Start a new Claude Code session and run /hooks to confirm the three hooks are listed (two PreToolUse, one UserPromptSubmit).'
}
