window.__register("/src/components/ExplorePage.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ExplorePage;
const react_1 = __importDefault(require("react"));
const LivingExhibits_jsx_1 = require("./LivingExhibits.jsx");
const DeepSea_jsx_1 = require("./DeepSea.jsx");
const explorePages_js_1 = require("../data/explorePages.js");
const ExhibitTools_jsx_1 = require("./ExhibitTools.jsx");
const ProcessSection_jsx_1 = require("./ProcessSection.jsx");
function ChapterContent({ chapter, pageKey, onOpenPattern, onNavigate }) {
    const isPatternGallery = pageKey === 'patterns' && chapter.id === 'patterns-gallery';
    return (react_1.default.createElement("section", { className: "detail-chapter reveal", id: chapter.id },
        react_1.default.createElement("div", { className: "detail-chapter-heading" },
            react_1.default.createElement("span", { className: "detail-chapter-index" }, chapter.index),
            react_1.default.createElement("div", null,
                react_1.default.createElement("p", { className: "detail-kicker" }, chapter.subtitle),
                react_1.default.createElement("h2", null, chapter.title))),
        react_1.default.createElement("div", { className: `detail-chapter-body${chapter.image ? ' has-image' : ''}` },
            react_1.default.createElement("div", { className: "detail-prose" },
                chapter.paragraphs?.slice(0, 1).map((p, i) => react_1.default.createElement("p", { key: i }, p)),
                chapter.paragraphs?.length > 1 && react_1.default.createElement("details", { className: "chapter-more" },
                    react_1.default.createElement("summary", null, "\u6DF1\u5165\u9605\u8BFB \u00B7 \u5C55\u5F00\u8D44\u6599"),
                    chapter.paragraphs.slice(1).map((p, i) => react_1.default.createElement("p", { key: i }, p))),
                chapter.bullets && react_1.default.createElement("ul", { className: "detail-bullets" }, chapter.bullets.map((item, i) => react_1.default.createElement("li", { key: i }, item))),
                chapter.quote && react_1.default.createElement("blockquote", { className: "detail-quote" },
                    "\u201C",
                    chapter.quote,
                    "\u201D")),
            chapter.image && react_1.default.createElement("figure", { className: "detail-figure" },
                react_1.default.createElement("img", { src: `./images/${chapter.image}`, alt: chapter.caption || chapter.title, loading: "lazy" }),
                react_1.default.createElement("figcaption", null, chapter.caption))),
        chapter.cards && react_1.default.createElement("div", { className: "detail-project-grid" }, chapter.cards.map((card, i) => react_1.default.createElement("article", { className: "detail-project-card", key: card.title },
            react_1.default.createElement("div", { className: "detail-project-image" },
                react_1.default.createElement("img", { src: `./images/${card.image}`, alt: card.title, loading: "lazy" })),
            react_1.default.createElement("div", { className: "detail-project-copy" },
                react_1.default.createElement("p", { className: "detail-kicker" }, card.tag),
                react_1.default.createElement("h3", null, card.title),
                react_1.default.createElement("p", null, card.text))))),
        isPatternGallery && react_1.default.createElement(ExhibitTools_jsx_1.ArchiveGallery, { onOpenPattern: onOpenPattern, onNavigate: onNavigate }),
        chapter.id === 'voyage-network' && react_1.default.createElement("div", null,
            react_1.default.createElement(LivingExhibits_jsx_1.VoyageScroll, null),
            react_1.default.createElement(ExhibitTools_jsx_1.VoyageMap, null)),
        chapter.id === 'belitung-discovery' && react_1.default.createElement(LivingExhibits_jsx_1.ArchiveDesk, null),
        chapter.id === 'kiln-glaze' && react_1.default.createElement(LivingExhibits_jsx_1.KilnLab, null),
        chapter.id === 'patterns-reading' && react_1.default.createElement(LivingExhibits_jsx_1.MotifLife, null),
        chapter.id === 'restore-record' && react_1.default.createElement("div", { className: "detail-restoration" },
            react_1.default.createElement(ProcessSection_jsx_1.RestorationTool, null)),
        chapter.id === 'renaissance-applications' && react_1.default.createElement(ExhibitTools_jsx_1.PatternStudio, null)));
}
function ExplorePage({ pageKey, onNavigate, onOpenPattern, onSection }) {
    const page = explorePages_js_1.explorePages[pageKey];
    if (!page)
        return null;
    const currentIndex = explorePages_js_1.exploreOrder.indexOf(pageKey);
    const previous = explorePages_js_1.explorePages[explorePages_js_1.exploreOrder[(currentIndex + explorePages_js_1.exploreOrder.length - 1) % explorePages_js_1.exploreOrder.length]];
    const next = explorePages_js_1.explorePages[page.next];
    const scrollToChapter = (id) => {
        const node = document.getElementById(id);
        if (node)
            node.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    };
    return react_1.default.createElement("main", { className: "detail-page", id: "detailTop" },
        react_1.default.createElement("section", { className: "detail-cover", style: { backgroundImage: `linear-gradient(90deg, rgba(16,20,20,.9), rgba(16,20,20,.55) 48%, rgba(16,20,20,.15)), url('./images/${page.cover}')`, backgroundPosition: page.coverPosition || 'center' } },
            react_1.default.createElement("div", { className: "detail-cover-inner" },
                react_1.default.createElement("button", { type: "button", className: "detail-back", onClick: () => onNavigate('home') },
                    react_1.default.createElement("span", null, "\u2190"),
                    " \u8FD4\u56DE\u5C55\u89C8\u9996\u9875"),
                react_1.default.createElement("div", { className: "detail-cover-meta" },
                    react_1.default.createElement("span", null, page.category),
                    react_1.default.createElement("i", null),
                    react_1.default.createElement("span", null,
                        "\u4E13\u9898 ",
                        page.number,
                        " / 06")),
                react_1.default.createElement("h1", null, page.title),
                react_1.default.createElement("p", null, page.subtitle),
                react_1.default.createElement("button", { type: "button", className: "detail-start", onClick: () => scrollToChapter(page.chapters[0].id) },
                    "\u4ECE\u672C\u7AE0\u5F00\u59CB ",
                    react_1.default.createElement("span", null, "\u2193"))),
            react_1.default.createElement("div", { className: "detail-cover-index" },
                page.number,
                react_1.default.createElement("span", null, " / 06"))),
        react_1.default.createElement("div", { className: "detail-main-layout" },
            react_1.default.createElement("aside", { className: "detail-toc" },
                react_1.default.createElement("p", { className: "detail-toc-title" },
                    "\u672C\u4E13\u9898\u76EE\u5F55 ",
                    react_1.default.createElement("span", null, "CONTENTS")),
                react_1.default.createElement("nav", { "aria-label": "\u672C\u4E13\u9898\u7AE0\u8282\u5BFC\u822A" },
                    page.chapters.map(chapter => react_1.default.createElement("button", { key: chapter.id, "data-chapter": chapter.id, type: "button", onClick: () => scrollToChapter(chapter.id) },
                        react_1.default.createElement("span", null, chapter.index),
                        chapter.title)),
                    pageKey === 'belitung' && react_1.default.createElement("button", { "data-chapter": "deep-sea", onClick: () => scrollToChapter('deep-sea') },
                        react_1.default.createElement("span", null, "\u2198"),
                        "\u6C89\u6D77\u5BFB\u74F7 \u00B7 \u4E92\u52A8")),
                react_1.default.createElement("button", { className: "detail-toc-home", type: "button", onClick: () => onNavigate('home') }, "\u2190 \u8FD4\u56DE\u603B\u89C8")),
            react_1.default.createElement("article", { className: "detail-article" },
                react_1.default.createElement("div", { className: "detail-lead reveal" },
                    react_1.default.createElement("p", { className: "detail-kicker" }, "\u4E13\u9898\u5BFC\u8BFB \u00B7 INTRODUCTION"),
                    react_1.default.createElement("p", null, page.lead)),
                react_1.default.createElement("div", { className: "detail-facts reveal" }, page.facts.map(fact => react_1.default.createElement("div", { className: "detail-fact", key: fact.label },
                    react_1.default.createElement("strong", null, fact.value),
                    react_1.default.createElement("span", null, fact.label)))),
                page.chapters.map(chapter => react_1.default.createElement(ChapterContent, { key: chapter.id, chapter: chapter, pageKey: pageKey, onOpenPattern: onOpenPattern, onNavigate: onNavigate })),
                pageKey === 'belitung' && react_1.default.createElement("div", null,
                    react_1.default.createElement(DeepSea_jsx_1.DeepSea, { onRestore: () => onNavigate('restoration'), onPuzzle: () => onSection('lab') }),
                    react_1.default.createElement(ExhibitTools_jsx_1.FinishReading, null)),
                react_1.default.createElement("div", { className: "detail-sources" },
                    react_1.default.createElement("p", { className: "detail-kicker" }, "\u8D44\u6599\u6765\u6E90\u4E0E\u5EF6\u4F38\u9605\u8BFB \u00B7 REFERENCES"),
                    react_1.default.createElement("div", null, page.sources.map((source, i) => react_1.default.createElement("a", { key: source.url, href: source.url, target: "_blank", rel: "noreferrer" },
                        react_1.default.createElement("span", null,
                            "0",
                            i + 1),
                        source.label,
                        react_1.default.createElement("b", null, "\u2197")))),
                    react_1.default.createElement("p", { className: "detail-source-note" }, "\u8BF4\u660E\uFF1A\u672C\u4E13\u9898\u4E3A\u6570\u5B57\u6587\u535A\u8BFE\u7A0B\u9879\u76EE\u7684\u5185\u5BB9\u6574\u7406\u4E0E\u89C6\u89C9\u9610\u91CA\uFF1B\u5668\u7269\u56FE\u50CF\u3001\u7EB9\u6837\u547D\u540D\u53CA\u6570\u5B57\u590D\u539F\u793A\u610F\u4E0D\u66FF\u4EE3\u6B63\u5F0F\u9986\u85CF\u6863\u6848\u6216\u8003\u53E4\u62A5\u544A\u3002")))),
        react_1.default.createElement("section", { className: "detail-pagination" },
            react_1.default.createElement("button", { type: "button", onClick: () => onNavigate(explorePages_js_1.exploreOrder[(currentIndex + explorePages_js_1.exploreOrder.length - 1) % explorePages_js_1.exploreOrder.length]) },
                react_1.default.createElement("span", null, "\u4E0A\u4E00\u4E13\u9898"),
                react_1.default.createElement("strong", null,
                    "\u2190 ",
                    previous.nav)),
            react_1.default.createElement("button", { type: "button", onClick: () => onNavigate(page.next) },
                react_1.default.createElement("span", null, "\u4E0B\u4E00\u4E13\u9898"),
                react_1.default.createElement("strong", null,
                    next.nav,
                    " \u2192"))));
}

});
