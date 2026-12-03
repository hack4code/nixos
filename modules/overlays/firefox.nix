(self: super: {
    firefox-bin-unwrapped = super.firefox-bin-unwrapped.overrideAttrs (oldAttrs: rec {
        version = "161.0.1";
        src = super.fetchurl {
            url = "https://download-installer.cdn.mozilla.net/pub/firefox/releases/${version}/linux-x86_64/en-US/firefox-${version}.tar.xz";
            hash = "sha256-nqKzbl1+XStziT1jLe46dKbT81IWovYJuTjLGo9fkek=";
            curlOpts = "-L --retry 8";
        };
    });
})


/* vim: set tabstop=4 shiftwidth=4 filetype=nix expandtab: */
