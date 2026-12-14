# Noop packages

Homebrew and Scoop packages for [Noop Desktop](https://noop.build).

## macOS (Homebrew)

```sh
brew tap noop-build/tap
brew trust noop-build/tap
brew install --cask noop-build/tap/noop
```

`brew trust` is needed because Homebrew does not load casks from
third-party taps until you trust them.

Noop is not signed with an Apple Developer ID yet. The first time you open
it, macOS will refuse. Open System Settings > Privacy & Security and choose
"Open Anyway" for Noop.

## Windows (Scoop)

```powershell
scoop bucket add noop https://github.com/noop-build/homebrew-tap
scoop install noop/noop
```

## How this stays current

`scripts/update.mjs` reads
`https://downloads.noop.build/noop/desktop/latest.json` and rewrites
`Casks/noop.rb` and `bucket/noop.json`. A scheduled workflow runs it every
hour and commits when a new release is out.
