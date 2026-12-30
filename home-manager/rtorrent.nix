{ config, pkgs, ... }:

let
    userName = config.userName;
    userHome = config.userHome;
    vpsIp4Address = config.vpsIp4Address;
    rtorrentListenPort = toString config.rtorrentListenPort;
    rtorrentPexPort = toString config.rtorrentPexPort;
    rtorrentConfigDir = "${userHome}/.config/rtorrent";
    rtorrentDownloadDir = "${userHome}/download/.rtorrent";
    rtorrentDataDir = "${userHome}/.local/share/rtorrent";
in
{
    home-manager.users.${userName} = {
        programs.rtorrent = {
            enable = true;

            extraConfig = ''
                network.local_address.set = ${vpsIp4Address}
                network.listen.port.range.set = ${rtorrentListenPort}-${rtorrentListenPort}
                network.listen.port.random.set = no

                dht.mode.set = auto
                dht.override_port.set = ${rtorrentPexPort}
                protocol.pex.set = yes

                ratio.enable = true
                ratio.min.set = 100
                ratio.max.set = 300
                ratio.upload.set = 2M

                throttle.up = slowupload,100
                throttle.max_uploads.set = 100
                throttle.max_uploads.global.set = 250

                throttle.min_peers.normal.set = 20
                throttle.max_peers.normal.set = 60
                throttle.min_peers.seed.set = 30
                throttle.max_peers.seed.set = 80
                trackers.numwant.set = 80
                method.insert = cfg.basedir,  private|const|string, (cat, "${rtorrentConfigDir}/")
                method.insert = cfg.download, private|const|string, (cat, "${rtorrentDownloadDir}/", "downloading/")
                method.insert = cfg.logs,     private|const|string, (cat, "${rtorrentDataDir}/", "log/")
                method.insert = cfg.logfile,  private|const|string, (cat, (cfg.logs), "rtorrent-", (system.time), ".log")
                method.insert = cfg.session,  private|const|string, (cat, "${rtorrentDataDir}/", "session/")
                method.insert = cfg.watch,    private|const|string, (cat, "${rtorrentDownloadDir}/", "watch/")

                execute.throw = sh, -c, (cat, "mkdir -p \"", (cfg.download), "\" ", "\"", (cfg.logs), "\" ", "\"", (cfg.session), "\" ", "\"", (cfg.watch), "/load\" ", "\"", (cfg.watch), "/start\" ")

                pieces.memory.max.set = 1800M

                session.path.set = (cat, (cfg.session))
                directory.default.set = (cat, (cfg.download))
                log.execute = (cat, (cfg.logs), "execute.log")
                log.xmlrpc = (cat, (cfg.logs), "rpc.log")
                execute.nothrow = sh, -c, (cat, "echo >", (session.path), "rtorrent.pid", " ", (system.pid))

                system.umask.set = 0027
                system.cwd.set = (directory.default)
                network.http.dns_cache_timeout.set = 25
                pieces.hash.on_completion.set = yes
                # view.sort_current = seeding, greater=d.ratio=
                keys.layout.set = qwerty

                network.rpc.use_xmlrpc.set = false
                network.rpc.use_jsonrpc.set = true

                method.insert = system.startup_time, value|const, (system.time)
                method.insert = d.data_path, simple, "if=(d.is_multi_file), (cat, (d.directory), /), (cat, (d.directory), /, (d.name))"
                method.insert = d.session_file, simple, "cat=(session.path), (d.hash), .torrent"

                schedule = monitor_diskspace, 60, 90, ((close_low_diskspace, 8000M))
                # schedule = watch_load, 15, 90, ((load.verbose, (cat, (cfg.watch), "load/*.torrent")))
                # schedule = watch_start, 15, 90, ((load.start_verbose, (cat, (cfg.watch), "start/*.torrent")))

                # system.daemon.set = true
                network.scgi.open_local = (cat, (session.path), rpc.socket)
                execute.nothrow = chmod, 770, (cat, (session.path), rpc.socket)

                print = (cat, "Logging to ", (cfg.logfile))
                log.open_file = "log", (cfg.logfile)

                method.insert = d.notify_message, simple, "cat = $d.name=, \": finished downloading\""
                method.set_key = event.download.finished, notify_me, "execute = ${pkgs.libnotify}/bin/notify-send, --icon=application-x-bittorrent, rtorrent, $d.notify_message="

                method.insert.value = event.download.finished_delayed.interval, 30
                view.add = finished_delayed
                view.persistent = finished_delayed
                method.insert = event.download.finished_delayed, multi|rlookup|static
                method.set_key = event.download.finished, !add_to_finished_delayed, "d.views.push_back_unique = finished_delayed; view.filter_download = finished_delayed"
                method.set_key = event.download.finished_delayed, !remove_from_finished_delayed, "d.views.remove = finished_delayed; view.filter_download = finished_delayed"
                schedule = event.download.finished_delayed, 60, 30, ((d.multicall2, finished_delayed, "branch=\"elapsed.greater=(d.timestamp.finished),(event.download.finished_delayed.interval)\", event.download.finished_delayed="))
                method.set_key = event.download.finished_delayed, erase_torrent, "d.erase="

                # color
                ui.color.title.set = "141 on 236"
                ui.color.footer.set = "141 on 236"
                ui.color.focus.set = "reverse"
                ui.color.label.set = ""
                ui.color.complete.set = "green"
                ui.color.seeding.set = "blue"
                ui.color.stopped.set = "red"
                ui.color.leeching.set = "cyan"
                ui.color.queued.set = "yellow"
                ui.color.incomplete.set = "yellow"
                ui.color.odd.set = "bold"
                ui.color.even.set = "red"
            '';
        };
    };
}


/* vim: set tabstop=4 shiftwidth=4 filetype=nix expandtab: */
