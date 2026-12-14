// Regenerates the Homebrew cask and the Scoop manifest from the published
// Noop Desktop release manifest.
import { writeFile } from 'node:fs/promises'

const LATEST_URL = 'https://downloads.noop.build/noop/desktop/latest.json'
const BASE_URL = 'https://downloads.noop.build/noop/desktop'

const response = await fetch(LATEST_URL)
if (!response.ok) throw new Error(`${LATEST_URL} returned ${response.status}`)
const { version, platforms } = await response.json()
const arm = platforms['mac-arm64']
const intel = platforms['mac-x64']
const windows = platforms['windows-x64']
if (!/^\d+\.\d+\.\d+$/.test(version) || !arm || !intel || !windows) {
  throw new Error('latest.json is missing a version or a platform')
}

const cask = `cask "noop" do
  arch arm: "arm64", intel: "x64"

  version "${version}"
  sha256 arm:   "${arm.sha256}",
         intel: "${intel.sha256}"

  url "${BASE_URL}/Noop-#{version}-oss-mac-#{arch}.dmg",
      verified: "downloads.noop.build/noop/desktop/"
  name "Noop"
  desc "Desktop bots that run on your own coding agents"
  homepage "https://noop.build/"

  livecheck do
    url "${LATEST_URL}"
    strategy :json do |json|
      json["version"]
    end
  end

  depends_on :macos

  app "Noop.app"

  caveats <<~EOS
    Noop is not signed with an Apple Developer ID yet. The first time you
    open it, macOS will refuse. Open System Settings > Privacy & Security
    and choose "Open Anyway" for Noop.
  EOS
end
`

const scoop = {
  version,
  description: 'Desktop bots that run on your own coding agents',
  homepage: 'https://noop.build/',
  license: 'MIT',
  architecture: {
    '64bit': {
      url: `${BASE_URL}/Noop-${version}-oss-win-x64.exe#/dl.7z`,
      hash: windows.sha256,
      pre_install: [
        'Expand-7zipArchive "$dir\\$PLUGINSDIR\\app-64.7z" "$dir"',
        'Remove-Item "$dir\\$PLUGINSDIR", "$dir\\Uninstall*" -Recurse -Force',
      ],
    },
  },
  shortcuts: [['Noop.exe', 'Noop']],
  checkver: { url: LATEST_URL, jsonpath: '$.version' },
}

await writeFile(new URL('../Casks/noop.rb', import.meta.url), cask)
await writeFile(new URL('../bucket/noop.json', import.meta.url), `${JSON.stringify(scoop, null, 4)}\n`)
console.log(`Wrote the cask and the Scoop manifest for ${version}.`)
