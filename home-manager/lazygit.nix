{ config, ... }:

let
    userName = config.userName;
in
{
    home-manager.users.${userName} = {
        programs.lazygit = {
            enable = true;

            shellWrapperName = "lg";
            enableZshIntegration = true;

            settings = {
                gui = {
                    theme = {
                        activeBorderColor = [
                            "green"
                            "bold"
                        ];
                        inactiveBorderColor = [
                            "black"
                        ];
                        selectedLineBgColor = [
                            "black"
                            "bold"
                        ];
                        defaultFgColor = [
                            "default"
                        ];
                        optionsTextColor = [
                            "blue"
                        ];
                    };
                    mouseEvents = false;
                    language = "en";
                    border = "rounded";
                    tabWidth = 4;
                    wrapLinesInDiffView = true;
                    colorScheme = "dark";
                    showCommandLog = false;
                    nerdFontsVersion = "3";
                    showFileIcons = true;
                    timeFormat = "2006-01-02";
                    shortTimeFormat = "15:04";
                };

                update = {
                    method = "never";
                    days = 36500;
                };
            };
        };
    };
}


/* vim: set tabstop=4 shiftwidth=4 filetype=nix expandtab: */
