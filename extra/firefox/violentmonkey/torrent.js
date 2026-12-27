// ==UserScript==
// @name            Torrent
// @namespace       Violentmonkey Scripts
// @version         4.3
// @description     Add a button in torrent sites to support adding torrent to Transmission|Rtorrent directly
// @author          Liu Wei
// @match           https://thepiratebay.org/*
// @match           http://piratebay*.onion/*
// @match           https://nyaa.si/*
// @match           https://rutracker.org/*
// @match           https://uindex.org/*
// @match           https://fitgirl-repacks.site/*
// @match           https://ext.to/*
// @icon            https://transmissionbt.com/favicon.ico
// @require         https://cdn.jsdelivr.net/npm/@violentmonkey/dom@2
// @require         https://code.jquery.com/jquery-4.1.0.min.js
// @run-at          document-end
// @inject-into     auto
// @grant           GM_xmlhttpRequest
// ==/UserScript==


'use strict';


const $ = window.jQuery;
const SITE = window.location.href;

const RE_PIRA = /thepiratebay.org|piratebay.*\.onion/i;
const RE_NYAA = /nyaa.si/i;
const RE_RUTRACKER = /rutracker.org/i;
const RE_UINDEX = /uindex.org/i;
const RE_FITGIRL = /fitgirl-repacks.site/i;


function send_torrent(button, app, magnet) {
    function ok() {
        button.text("✔️");
    }

    function error() {
        button.text("❌");
    }

    GM_xmlhttpRequest({
        method: "POST",
        url: "http://127.0.0.1:8080/" + app + "/torrent",
        data: JSON.stringify({
            "magnet": magnet
        }),
        headers: {
            "Content-Type": "application/json"
        },
        timeout: 8000,
        onload: function (response) {
            const code = response.status;
            switch (code) {
                case 200:
                    ok()
                    break;

                default:
                    error();
                    const result = JSON.parse(response.responseText);
                    console.log(app + ": status_code=", code, "\n", result.detail);
            }
        },
        ontimeout: function (response) {
            console.log(app + ": timeout");
            error();
        }
    });
}


function add_app_button(app, p, ind, magnet, button_text) {
    const CSS_BUTTON = {
        "margin": "0 2px 0 2px",
        "display": "inline-block",
        "font-family": "Twitter Color Emoji",
        "text-align": "center"
    };
    const CSS_PARENT = {
        "align-items": "center",
        "place-items": "center"
    };
    const id = app + "_" + ind;
    const selector = 'a[id^="' + app + '_"]';

    const button = $("<a>", {
        "id": id,
        "text": button_text,
        "data-magnet": magnet
    });
    button.css(CSS_BUTTON);
    button.click(function() {
        const magnet = $(this).data("magnet");
        send_torrent($(this), app, magnet);
    });

    if (p.find(selector).length === 0) {
        p.css(CSS_PARENT);
        p.append(button);
    };
}


function add_buttons() {
    $('a[href^="magnet:"]').each(function (ind) {
        const magnet = $(this).attr("href").trim();
        const p = $(this).parent();
        add_app_button("transmission", p, ind, magnet, "🕷️");
        add_app_button("rtorrent", p, ind, magnet, "🐝");
    });
}


(function () {
    if (RE_UINDEX.test(SITE) || RE_FITGIRL.test(SITE)) {
        add_buttons();
    }
    else {
        VM.observe(document.body, () => {
            add_buttons();
        });
    };
})();


/* vim: set ts=4 sw=4 sts=4 ft=javascript et: */
