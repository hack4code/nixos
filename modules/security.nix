{ config, pkgs, ... }:

let
    userName = config.userName;
in
{
    security = {
        rtkit = {
            enable = true;
        };

        polkit = {
            enable = true;
        };

        tpm2 = {
            enable = true;

            pkcs11 = {
                enable = true;
            };

            fapi = {
                ekCertLess = true;
                profileName = "P_RSA2048SHA256";
            };
        };

        pam = {
            loginLimits = [
                {
                    domain = "*";
                    type = "-";
                    item = "memlock";
                    value = "unlimited";
                }

                {
                    domain = "*";
                    type = "-";
                    item = "nice";
                    value = "-20";
                }

                {
                    domain = "*";
                    type = "-";
                    item = "rtprio";
                    value = "unlimited";
                }

                {
                    domain = "*";
                    type = "-";
                    item = "nofile";
                    value = "524288";
                }

                {
                    domain = "*";
                    type = "-";
                    item = "nproc";
                    value = "127461";
                }
            ];

            services = {
                swaylock = {
                    enable = true;
                    name = "swaylock";
                    fprintAuth = true;
                    logFailures = false;
                    text = ''
                        auth sufficient ${pkgs.linux-pam}/lib/security/pam_unix.so try_first_pass likeauth nullok
                        auth sufficient ${pkgs.fprintd}/lib/security/pam_fprintd.so
                        auth required ${pkgs.linux-pam}/lib/security/pam_deny.so
                        auth required ${pkgs.linux-pam}/lib/security/pam_unix.so
                    '';
                };

                login = {
                    unixAuth = true;
                    fprintAuth = false;
                };
            };
        };

        wrappers = {
            netwatch = {
                source = "${pkgs.netwatch}/bin/netwatch";
                capabilities = "cap_net_raw,cap_bpf,cap_perfmon+eip";
                owner = userName;
                group = "wheel";
                permissions = "u+rx,g+rx";
            };
        };
    };
}


/* vim: set tabstop=4 shiftwidth=4 filetype=nix expandtab: */
