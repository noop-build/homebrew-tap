cask "noop" do
  arch arm: "arm64", intel: "x64"

  version "0.1.1"
  sha256 arm:   "594b6aa309ea8f4f2b5207418769544ea395d72616019802b35f0fc4bdc11f24",
         intel: "01a9ac5949eeeeb43164711cffb30424bac0b04519d7cbb41f75213f35184010"

  url "https://downloads.noop.build/noop/desktop/Noop-#{version}-oss-mac-#{arch}.dmg"
  name "Noop"
  desc "Desktop bots that run on your own coding agents"
  homepage "https://noop.build/"

  livecheck do
    url "https://downloads.noop.build/noop/desktop/latest.json"
    strategy :json do |json|
      json["version"]
    end
  end

  depends_on macos: :monterey

  app "Noop.app"

  caveats <<~EOS
    Noop is not signed with an Apple Developer ID yet. The first time you
    open it, macOS will refuse. Open System Settings > Privacy & Security
    and choose "Open Anyway" for Noop.
  EOS
end
