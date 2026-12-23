#!/usr/bin/env python


import sys

import i3ipc
import httpx


I3 = i3ipc.Connection()


def current_focused_workspace() -> str | None:
    workspaces = I3.get_workspaces()
    return next(
        (workspace.name for workspace in workspaces if workspace.focused),
        None
    )


if __name__ == "__main__":
    url = sys.argv[1].strip(' \n\r')
    if (workspace := current_focused_workspace()) is None:
        sys.exit(-1)
    data = {
        "workspace": workspace,
        "url": url
    };
    httpx.post(
        "http://127.0.0.1:8080/url/open",
        json=data
    )


# vim: ts=4 sw=4 sts=4 ft=python et:
