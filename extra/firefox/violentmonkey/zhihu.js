// ==UserScript==
// @name           知乎
// @namespace      Violentmonkey Scripts
// @version        1.3
// @description    Adjust content width
// @author         code4hack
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
    $('.LeanAppHeaderBar').hide();

    if (SITE.endsWith("zhihu.com/")) {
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

        $('button.QuestionRichText-more').click();
    }
    else if (SITE.includes("/p/")) {
        $('aside').hide();
        $('.Question-sideColumn').hide();
        $('div[data-tshape-right-sidebar="true"]').hide();

        $('.App-main').css("padding-left", "160px");
        $('.Post-RichTextContainer').css("font-family", "vivo Sans");
    };

    VM.observe(document.body, () => {
        if (SITE.endsWith("zhihu.com/")) {
            $('.TopstoryItem--advertCard').hide();
            $('.Topstory-mainColumn').children().not('.Topstory-mainColumnCard').hide();

            $('.TopstoryItem-isRecommend').css("padding-bottom", "30px");
            $('.ContentItem-title').css({
                "font-family": "vivo Sans SC VF",
                "margin-bottom": "6px"
            });
            $('.Post-RichTextContainer').css("font-family", "MiSans");
            $('.RichContent-inner').css("font-family", "MiSans");
        }
        else if (SITE.includes("/question/")) {
            $('.Question-sideColumn').hide();
            $('div[role="list"]').children().not(".List-item").hide();
            $('div[data-zop-questionanswerlist="true"]').children().not(".Card").hide();

            $('.RichContent-inner').css("font-family", "vivo Sans");
        }
        else if (SITE.includes("/p/")) {
            $('div.ContentItem-time + div').hide();
            $('div.Post-topicsAndReviewer + div').hide();

            $('.RichContent-inner').css("font-family", "vivo Sans");
        };

        $('.CommentContent').css({
            "font-size": "12px",
            "font-weight": "400"
        });

        $('.CornerButtons').hide();
    });
})();


/* vim: set ts=4 sw=4 sts=4 ft=javascript et: */
