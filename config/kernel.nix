{ lib, ... }:

{
    options = with lib; with types; {
        kernelVersion = mkOption { type = str; };
        kernelHash = mkOption { type = str; };
        kernelUrl = mkOption { type = str; };
    };

    config = {
        kernelVersion = "7.3.9";
        kernelHash = "0b4e36affa68dcfe85fee4575e1760060fbf5d47b1794d63f9509c1a5dcc34ae";
        kernelUrl = "https://cdn.kernel.org/pub/linux/kernel/v7.x/linux-7.3.9.tar.xz";
    };
}


/* vim: set tabstop=4 shiftwidth=4 filetype=nix expandtab: */
