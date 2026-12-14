cask "noop" do
  arch arm: "arm64", intel: "x64"

  version "0.1.0"
  sha256 arm:   "8a322c780f76936157f542100acc35963409d09ed62ef145001490c1321a7992",
         intel: "90fc073c5c806b31af6a12a161cff8f0ff2857661d27d04e9148a8b1bd25a91d"

  url "https://downloads.noop.build/noop/desktop/Noop-#{version}-oss-mac-#{arch}.dmg",
      verified: "downloads.noop.build/noop/desktop/"
  name "Noop"
  desc "Desktop bots that run on your own coding agents"
  homepage "https://noop.build/"

  livecheck do
    url "https://downloads.noop.build/noop/desktop/latest.json"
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
