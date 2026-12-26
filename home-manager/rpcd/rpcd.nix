{ pkgs ? import <nixpkgs> {}, ... }:

pkgs.python3Packages.buildPythonApplication {
    pname = "rpcdaemon";
    version = "1.2.0";
    src = ./src/.;
    pyproject = true;
    dontCheckRuntimeDeps = true;

    nativeBuildInputs = with pkgs; [
        python3Packages.setuptools
        wrapGAppsHook4
    ];

    propagatedBuildInputs = with pkgs.python3Packages; [
        fastapi
        dasbus
        httpx
        uvicorn
        yt-dlp
        i3ipc
        systemd-python
        python-mpd2
    ];
}


/* vim: set tabstop=4 shiftwidth=4 filetype=nix expandtab: */
