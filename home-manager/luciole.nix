{ config, inputs, ... }:

let
    userName = config.userName;
in
{
    home-manager.users.${userName} = {
        imports = [
            inputs.luciole.homeModules.default
        ];

        programs.luciole = {
            enable = true;
            settings = {
                browser = {
                    view_mode = "grid";
                    show_hidden = false;
                };
            };
        };
    };
}


/* vim: set tabstop=4 shiftwidth=4 filetype=nix expandtab: */
