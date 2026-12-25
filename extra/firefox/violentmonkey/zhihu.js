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
    $('header').hide();

    if (SITE.endsWith("zhihu.com/") || SITE.endsWith("zhihu.com")) {
        $('nav').hide();
        $('.Topstory-container').children().not('.Topstory-mainColumn').hide();

        $('.Topstory-mainColumnCard').css({
            "width": "740px",
            "padding-left": "100px"
        });
    }
    else if (SITE.includes("/question/")) {
        $('aside').hide();

        $('.QuestionPage').css({
            "width": "950px",
            "padding-left": "150px"
        });
        $('html').attr("style", "--container-main-column-width:720px");
    }
    else if (SITE.includes("/p/")) {
        $('aside').hide();
        $('div[data-tshape-right-sidebar="true"]').hide();
        $('.Question-sideColumn').hide();

        $('.App-main').css("padding-left", "160px");
        $('.Post-RichTextContainer').css("font-family", "vivo Sans");
    };

    VM.observe(document.body, () => {
        if (SITE.endsWith("zhihu.com/") || SITE.endsWith("zhihu.com")) {
            $('.Topstory-mainColumn').children().not('.Topstory-mainColumnCard').hide();

            $('.TopstoryItem-isRecommend').css("padding-bottom", "30px");
            $('.ContentItem-title').css({
                "font-family": "vivo Sans SC VF",
                "margin-bottom": "6px"
            });
            $('.Post-RichTextContainer').css({
                "font-family": "MiSans",
            });
            $('.RichContent-inner').css({
                "font-family": "MiSans",
            });
        }
        else if (SITE.includes("/question/")) {
            $('.Question-sideColumn').hide();
            $('.RichContent-inner').css({
                "font-family": "vivo Sans",
            });
        }
        else if (SITE.includes("/p/")) {
            $('.RichContent-inner').css({
                "font-family": "vivo Sans",
            });
        };

        $('.CommentContent').css({
            "font-size": "12px",
            "font-weight": "400"
        });

        $('.CornerButtons').hide();
        $('.pc-article-answer-text-chain').hide();
        $('.pc-article-answer-big-img').hide();
    });
})();


/* vim: set ts=4 sw=4 sts=4 ft=javascript et: */
