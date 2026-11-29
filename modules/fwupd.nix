{ ... }:

{
    services.fwupd = {
        enable = true;

        uefiCapsuleSettings = {
            DisableShimForSecureBoot = true;
        };
    };
}


/* vim: set tabstop=4 shiftwidth=4 filetype=nix expandtab: */
