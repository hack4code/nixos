{ config, ... }:

let
    userName = config.userName;
in
{
    home-manager.users.${userName} = {
        programs.swayimg = {
            enable = true;
            initLua = "
                swayimg.viewer.on_key(\"q\", function()
                    swayimg.exit()
                end)
            ";
        };
    };
}


/* vim: set tabstop=4 shiftwidth=4 filetype=nix expandtab: */
