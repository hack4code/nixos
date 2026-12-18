// ==UserScript==
// @name           知乎
// @namespace      Violentmonkey Scripts
// @version        1.3
// @description    Adjust content width
// @author         Liu Wei
// @match          https://*.zhihu.com/*
// @icon           https://static.zhihu.com/heifetz/assets/apple-touch-icon-152.81060cab.png
// @require        https://cdn.jsdelivr.net/npm/@violentmonkey/dom@2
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

        $('.Topstory-mainColumnCard').css({
            "width": "720px",
            "padding-left": "20px"
        });
    }
    else if (SITE.includes("question/")) {
        $('header').hide();
        $('aside').hide();
        $('.Question-sideColumn').hide();

        $('.QuestionPage').css("padding-left", "150px");
        $('html').attr("style", "--container-main-column-width:900px");
    }

    VM.observe(document.body, () => {
        $('.CornerButtons').hide();
        $('.pc-article-answer-text-chain').hide();

        $('.ContentItem-title').css({
            "font-family": "WenYuan Sans SC",
            "font-size": "18px",
            "margin-bottom": "6px"
        });
        $('.RichContent-inner').css({
            "font-family": "MiSans",
            "font-size": "16px"
        });
        $('.Post-RichTextContainer').css({
            "font-family": "MiSans",
            "font-size": "15px"
        });
        $('.CommentContent').css({
            "font-size": "12px",
            "font-weight": "400"
        });
    });
})();


/* vim: set ts=4 sw=4 sts=4 ft=javascript et: */
