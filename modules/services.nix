{ pkgs, ... }:

{
    services = {
        hardware = {
            bolt = {
                enable = true;
            };
        };

        avahi = {
            enable = true;
            nssmdns4 = true;
            nssmdns6 = true;
            settings = {
                publish = {
                    disable-publishing = false;
                    publish-addresses = true;
                };
            };
        };

        acpid = {
            enable = true;
        };

        upower = {
            enable = true;
        };

        usbmuxd = {
            enable = true;
            package = pkgs.usbmuxd2;
        };

        power-profiles-daemon = {
            enable = true;
        };

        fprintd = {
            enable = true;
        };

        xserver = {
            videoDrivers = [
                "modesetting"
            ];
        };
    };
}


/* vim: set tabstop=4 shiftwidth=4 filetype=nix expandtab: */
