window.__register("/src/components/StorySection.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = StorySection;
const react_1 = __importDefault(require("react"));
function StorySection({ onNavigate }) {
    return react_1.default.createElement("section", { className: "story-section", id: "story" },
        react_1.default.createElement("div", { className: "section-container story-grid" },
            react_1.default.createElement("div", { className: "story-left reveal" },
                react_1.default.createElement("p", { className: "eyebrow" },
                    react_1.default.createElement("span", { className: "eyebrow-line" }),
                    " \u9ED1\u77F3\u53F7 \u00B7 BELITUNG SHIPWRECK"),
                react_1.default.createElement("h2", { className: "display-heading" },
                    "\u5343\u5E74\u6C89\u7761",
                    react_1.default.createElement("br", null),
                    react_1.default.createElement("em", null, "\u91CD\u73B0\u4E8E\u4E16")),
                react_1.default.createElement("div", { className: "stat-grid", "aria-label": "\u9ED1\u77F3\u53F7\u6587\u7269\u6570\u636E" },
                    react_1.default.createElement("div", { className: "stat" },
                        react_1.default.createElement("strong", null, "60,000+"),
                        react_1.default.createElement("span", null, "\u51FA\u6C34\u9676\u74F7\u6570\u91CF\u7EA7")),
                    react_1.default.createElement("div", { className: "stat" },
                        react_1.default.createElement("strong", null, "1998"),
                        react_1.default.createElement("span", null, "\u6C89\u8239\u53D1\u73B0\u5E74\u4EFD")),
                    react_1.default.createElement("div", { className: "stat" },
                        react_1.default.createElement("strong", null, "9\u4E16\u7EAA"),
                        react_1.default.createElement("span", null, "\u6C89\u8239\u4E0E\u8D27\u7269\u5E74\u4EE3")),
                    react_1.default.createElement("div", { className: "stat" },
                        react_1.default.createElement("strong", null, "\u52FF\u91CC\u6D1E"),
                        react_1.default.createElement("span", null, "\u5370\u5EA6\u5C3C\u897F\u4E9A\u6D77\u57DF")))),
            react_1.default.createElement("figure", { className: "story-photo reveal" },
                react_1.default.createElement("img", { src: "./images/shipwreck.webp", alt: "\u9ED1\u77F3\u53F7\u6C89\u8239\u4E3B\u9898\u56FE\u50CF", loading: "lazy", width: "546", height: "728" })),
            react_1.default.createElement("div", { className: "story-copy reveal" },
                react_1.default.createElement("p", null, "\u9ED1\u77F3\u53F7\uFF08Belitung Shipwreck\uFF09\u662F\u4E00\u8258\u4E5D\u4E16\u7EAA\u7684\u963F\u62C9\u4F2F\u5F0F\u7F1D\u5408\u6728\u8239\uFF0C1998\u5E74\u5728\u5370\u5EA6\u5C3C\u897F\u4E9A\u52FF\u91CC\u6D1E\u5C9B\u9644\u8FD1\u6D77\u57DF\u88AB\u53D1\u73B0\u3002"),
                react_1.default.createElement("p", null, "\u6C89\u8239\u4E2D\u53D1\u73B0\u4E86\u516D\u4E07\u4F59\u4EF6\u4E2D\u56FD\u9676\u74F7\uFF0C\u4EE5\u53CA\u91D1\u94F6\u5668\u3001\u94DC\u955C\u3001\u94C5\u952D\u548C\u9999\u6599\u5BB9\u5668\u7B49\u8D27\u7269\u3002\u53F2\u5BC6\u68EE\u5B66\u4F1A\u8D44\u6599\u8BB0\u8F7D\uFF0C\u5176\u4E2D\u5305\u62EC\u7EA655,000\u4EF6\u957F\u6C99\u7A91\u7897\u548C\u7EA62,500\u4EF6\u5176\u4ED6\u957F\u6C99\u7A91\u5668\u7269\u3002"),
                react_1.default.createElement("p", null, "\u8FD9\u6279\u5668\u7269\u8BA9\u7814\u7A76\u8005\u5F97\u4EE5\u91CD\u65B0\u8BA4\u8BC6\u5510\u4EE3\u9676\u74F7\u751F\u4EA7\u3001\u6D77\u4E0A\u8FD0\u8F93\u4E0E\u8DE8\u533A\u57DF\u5E02\u573A\u4E4B\u95F4\u7684\u8054\u7CFB\u3002"),
                react_1.default.createElement("p", { className: "story-note" },
                    react_1.default.createElement("span", null),
                    " 1998 \u5E74\u53D1\u73B0 \u00B7 \u52FF\u91CC\u6D1E\u5C9B\u9644\u8FD1\u6D77\u57DF"),
                react_1.default.createElement("button", { className: "section-cta", type: "button", onClick: () => onNavigate('belitung') },
                    "\u8FDB\u5165\u9ED1\u77F3\u53F7\u6863\u6848 ",
                    react_1.default.createElement("span", null, "\u2197")))));
}

});
