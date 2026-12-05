{ config, pkgs, pkgs-unstable, ... }:

let
    eGPUPciID = config.eGPUPciID;
in
{
    hardware.xpadneo.enable = true;

    environment.systemPackages = with pkgs; [
        /* wine */
        wine-wayland
        /* */
        tetris
        /* ps2 */
        pcsx2
        /* ps3 */
        # rpcs3
        /* ps4 */
        # shadps4
        /* Wii U */
        # cemu
        /* switch */
        nsz
        /* windows */
    ] ++ [
        /* switch */
        pkgs-unstable.eden
        /* windows */
        (pkgs-unstable.bottles.override { removeWarningPopup = true; })
    ];

    programs = {
        gamemode = {
            enable = true;

            enableRenice = true;

            settings = {
                general = {
                    # renice = 4;
                    inhibit_screensaver = 1;
                };

                gpu = {
                    apply_gpu_optimisations = "accept-responsibility";
                    gpu_device = 1;
                    amd_performance_level = "high";
                };
            };
        };

        gamescope = {
            enable = true;

            capSysNice = true;
            enableWsi = false;

            args = [
                "--rt"
                "--hdr-enabled"
                "--force-windows-fullscreen"
                "--backend wayland"
                "--prefer-vk-device ${eGPUPciID}"
            ];
        };
    };
}


/* vim: set tabstop=4 shiftwidth=4 filetype=nix expandtab: */
