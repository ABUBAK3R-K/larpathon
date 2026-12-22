# Run beside SHIPPD.bundle from a machine signed in to GitHub through Git.
$ErrorActionPreference = 'Stop'
$remote = 'https://github.com/ABUBAK3R-K/larpathon.git'
$bundle = Join-Path $PSScriptRoot 'SHIPPD.bundle'
$repo = Join-Path $PSScriptRoot '.cache\publish-history'
if (!(Test-Path -LiteralPath $bundle)) { throw 'Missing SHIPPD.bundle' }
if (!(Test-Path -LiteralPath $repo)) {
    git clone --bare $bundle $repo
    if ($LASTEXITCODE) { throw 'Could not read the bundle.' }
}
git --git-dir=$repo fetch $bundle 'refs/heads/main:refs/heads/main'
if ($LASTEXITCODE) { throw 'Could not load main. Check bundle history.' }
$commits = @(git --git-dir=$repo rev-list --reverse --first-parent main)
if ($LASTEXITCODE -or !$commits.Count) { throw 'No release history.' }
$refs = @(git ls-remote --heads $remote)
if ($LASTEXITCODE) { throw 'GitHub is unreachable. Check the connection and Git credentials.' }
$tip = $refs | Where-Object { $_.EndsWith("refs/heads/main") } | Select-Object -First 1
$start = 0
if ($tip) {
    $pos = [array]::IndexOf($commits, ($tip -split '\s+')[0])
    if ($pos -lt 0) { throw 'Remote main has independent commits. Review before merging.' }
    $start = $pos + 1
} elseif ($refs.Count) {
    throw 'The remote uses another branch. Review before publishing.'
}
for ($i = $start; $i -lt $commits.Count; $i++) {
    $commit = $commits[$i]
    git --git-dir=$repo log -1 --oneline $commit
    git --git-dir=$repo push $remote "${commit}:refs/heads/main"
    if ($LASTEXITCODE) { throw 'Batch stopped. Resolve the Git error and rerun to resume.' }
}
$check = git ls-remote $remote refs/heads/main
if ($LASTEXITCODE -or !$check -or ($check -split '\s+')[0] -ne $commits[-1]) { throw 'Could not verify remote HEAD.' }
Write-Output 'All batches verified on GitHub.'
