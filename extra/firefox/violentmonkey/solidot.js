// ==UserScript==
// @name           奇客
// @namespace      Violentmonkey Scripts
// @version        1.2
// @description    Remove Ads
// @author         code4hack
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
    $('#ads').hide();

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

    $('.logo_sosobox').hide();
    $('.headWraningBox').css("visibility", "hidden");
    $('.nav-secondary-wrap').hide();
    $('#right').hide();
    $('#footer').children().not('.famous').hide();

    $('.p_mainnew,.ct_tittle').css({
        "font-family": "MiSans",
        "font-style": "normal"
    });

    $('.p_mainnew').css("font-size", "14px");

    $('#main').css({
        "min-width": "700px",
        "width": "730px"
    });

    $('#center').css("width", "700px");
})();


/* vim: set ts=4 sw=4 sts=4 ft=javascript et: */
