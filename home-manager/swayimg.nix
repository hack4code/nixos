{ config, ... }:

let
    userName = config.userName;
in
{
    home-manager.users.${userName} = {
        programs.swayimg = {
            enable = true;

            initLua = "
                swayimg.overlay = true
                swayimg.viewer.default_position = \"center\"
                swayimg.viewer.autopos = \"center\"
                swayimg.viewer.default_scale = \"optimal\"
                swayimg.viewer.set_image_background(0xff000000)
                swayimg.viewer.set_window_background(0x00000000)
                swayimg.decoration = false
                swayimg.text.font = \"Roboto\"
                swayimg.text.size = 12

                swayimg.viewer.on_key(\"q\", function()
                    swayimg.exit()
                end)

                swayimg.viewer.on_key(\"Escape\", function()
                    swayimg.exit()
                end)
            ";
        };
    };
}


/* vim: set tabstop=4 shiftwidth=4 filetype=nix expandtab: */
