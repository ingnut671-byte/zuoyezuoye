window.__register("/src/components/ExploreHubSection.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ExploreHubSection;
const react_1 = __importDefault(require("react"));
const explorePages_js_1 = require("../data/explorePages.js");
const images = { voyage: 'hero-2.webp', belitung: 'shipwreck.webp', kiln: 'artifact-08.webp', patterns: 'pattern-1.webp', restoration: 'restore-bowl-clean.webp', renaissance: 'pattern-2.webp' };
function ExploreHubSection({ onNavigate }) {
    return react_1.default.createElement("section", { className: "explore-hub", id: "explore" },
        react_1.default.createElement("div", { className: "section-container" },
            react_1.default.createElement("div", { className: "section-heading reveal" },
                react_1.default.createElement("div", null,
                    react_1.default.createElement("p", { className: "eyebrow eyebrow-gold" },
                        react_1.default.createElement("span", { className: "eyebrow-line" }),
                        " \u6DF1\u5165\u63A2\u7D22 \u00B7 EXPLORE THE ARCHIVE"),
                    react_1.default.createElement("h2", null, "\u6CBF\u7740\u516D\u4E2A\u5165\u53E3\uFF0C\u8D70\u8FD1\u5343\u5E74\u6D77\u4E1D")),
                react_1.default.createElement("p", { className: "section-aside" }, "\u4ECE\u822A\u7EBF\u3001\u6C89\u8239\u5230\u7EB9\u9970\u4E0E\u6570\u5B57\u65B0\u751F")),
            react_1.default.createElement("div", { className: "explore-hub-grid" }, explorePages_js_1.exploreOrder.map((key, i) => {
                const page = explorePages_js_1.explorePages[key];
                return react_1.default.createElement("button", { className: "explore-hub-card reveal", key: key, type: "button", onClick: () => onNavigate(key) },
                    react_1.default.createElement("span", { className: "explore-hub-image" },
                        react_1.default.createElement("img", { src: `./images/${images[key]}`, alt: "", loading: "lazy" }),
                        react_1.default.createElement("span", { className: "explore-hub-number" }, page.number)),
                    react_1.default.createElement("span", { className: "explore-hub-copy" },
                        react_1.default.createElement("span", { className: "detail-kicker" }, page.category),
                        react_1.default.createElement("strong", null, page.nav),
                        react_1.default.createElement("span", { className: "explore-hub-arrow" }, "\u8FDB\u5165\u4E13\u9898 \u2197")));
            }))));
}

});
