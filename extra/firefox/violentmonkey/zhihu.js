// ==UserScript==
// @name           知乎
// @namespace      Violentmonkey Scripts
// @version        1.2
// @description    Adjust content width
// @author         Liu Wei
// @match          https://*.zhihu.com/*
// @icon           https://static.zhihu.com/heifetz/favicon.ico
// @require        https://code.jquery.com/jquery-4.1.0.min.js
// @inject-into    auto
// @grant          none
// @run-at         document-end
// ==/UserScript==


'use strict';


const $ = window.jQuery;
const SITE = window.location.href;

(function() {
    if (SITE.endsWith("zhihu.com/")) {
        $('header').hide();
        $('nav').hide();
        $('.WriteArea').hide();
        $('.Topstory-container').children().not('.Topstory-mainColumn').hide();

        $('.Topstory-mainColumnCard').css("width", "800px");
        $('.Topstory-mainColumnCard').css("padding-left", "20px");
    }
    else if (SITE.includes("question/")) {
        $('header').hide();
        $('aside').hide();

        $('html').attr("style", "--container-main-column-width:900px");
        $('.QuestionPage').css("padding-left", "150px");
    }
    /* UP Button */
    $('.CornerButtons').hide();
})();


/* vim: set ts=4 sw=4 sts=4 ft=javascript et: */
