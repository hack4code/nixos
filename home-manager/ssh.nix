{ config, ... }:

let
    userName = config.userName;
    vpsName = config.vpsName;
    vpsIpAddr = config.wgServerIp4Address;
in
{
    home-manager.users.${userName} = {
        programs.ssh = {
            enable = true;
            enableDefaultConfig = false;

            settings = {
                "${vpsName}" = {
                    host = vpsName;
                    hostname = vpsIpAddr;
                    port = 22;
                    user = "root";
                    addressFamily = "inet";
                    checkHostIP = false;
                    compression = true;
                    forwardX11 = false;
                    hashKnownHosts = false;
                    serverAliveCountMax = 3;
                    serverAliveInterval = 16;
                    LogLevel = "QUIET";
                    StrictHostKeyChecking = "no";
                    EnableEscapeCommandline = "yes";
                    UserKnownHostsFile = "/dev/null";
                    PKCS11Provider = "/run/current-system/sw/lib/libtpm2_pkcs11.so";
                };
            };
        };

    };
}


/* vim: set tabstop=4 shiftwidth=4 filetype=nix expandtab: */
