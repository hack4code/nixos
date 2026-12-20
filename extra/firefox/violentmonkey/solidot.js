// ==UserScript==
// @name           奇客
// @namespace      Violentmonkey Scripts
// @version        1.2
// @description    Remove Ads
// @author         Liu Wei
// @match          https://*.solidot.org/*
// @icon           https://www.solidot.org/favicon.ico
// @require        https://cdn.jsdelivr.net/npm/@violentmonkey/dom@2
// @require        https://cdn.jsdelivr.net/npm/@violentmonkey/shortcut@1
// @require        https://code.jquery.com/jquery-4.1.0.min.js
// @grant          none
// @run-at         document-end
// ==/UserScript==


'use strict';


const $ = window.jQuery;


(function() {
    $node = $('#ads');
    if ($node.length) {
        $node.hide();
    }

    $node = $('#ads + div');
    $node.find('a').each(function () {
        const txt = $(this).text();
        if (txt.includes("NVIDIA")) {
            $node.hide();
            const $next = $node.next();
            $next.find('a').each(function () {
                const txt = $(this).text();
                if (txt.includes("NVIDIA")) {
                    $next.hide();
                };
            });
        };
    });

    $node = $('.logo_sosobox');
    if ($node.length) {
        $node.hide();
    }

    $node = $('.headWraningBox');
    if ($node.length) {
        $node.css("visibility", "hidden");
    }

    $node = $('.nav-secondary-wrap');
    if ($node.length) {
        $node.hide();
    }

    $node = $('#right');
    if ($node.length) {
        $node.hide();
    }

    $('#footer').children().not('.famous').hide();

    $node = $('.p_mainnew,.ct_tittle');
    if ($node.length) {
        $node.css({
            "font-family": "MiSans",
            "font-style": "normal"
        });
    }

    $node = $('.p_mainnew');
    if ($node.length) {
        $node.css("font-size", "14px");
    }

    $node = $('#main');
    if ($node.length) {
        console.log("main: 1000px");
        $node.css({
            "min-width": "800px",
            "width": "1000px"
        });
    };

    $node = $('#center');
    if ($node.length) {
        console.log("center: 970px");
        $node.css("width", "970px");
    }
})();


/* vim: set ts=4 sw=4 sts=4 ft=javascript et: */
