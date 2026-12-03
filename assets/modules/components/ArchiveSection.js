window.__register("/src/components/ArchiveSection.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ArchiveSection;
const react_1 = __importDefault(require("react"));
const HoverLens_jsx_1 = __importDefault(require("./HoverLens.jsx"));
const patterns_js_1 = require("../data/patterns.js");
function ArchiveSection({ onOpen, onNavigate }) {
    return react_1.default.createElement("section", { className: "archive-section", id: "archive" },
        react_1.default.createElement("div", { className: "section-container" },
            react_1.default.createElement("div", { className: "section-heading reveal" },
                react_1.default.createElement("div", null,
                    react_1.default.createElement("p", { className: "eyebrow" },
                        react_1.default.createElement("span", { className: "eyebrow-line" }),
                        " \u94DC\u5B98\u7A91\u7EB9\u9970\u56FE\u9274 \u00B7 PATTERN ARCHIVE"),
                    react_1.default.createElement("h2", null, "\u516D\u6B3E\u7ECF\u5178\u7EB9\u9970")),
                react_1.default.createElement("p", { className: "section-aside" }, "\u70B9\u51FB\u5361\u7247\u67E5\u770B\u6570\u5B57\u5F71\u50CF\u5BF9\u6BD4\u4E0E\u7EB9\u6837\u91CA\u8BFB")),
            react_1.default.createElement("div", { className: "archive-grid", id: "archiveGrid" }, patterns_js_1.entries.slice(0, 6).map((entry, index) => react_1.default.createElement("button", { className: "archive-card reveal", type: "button", key: entry.title, "aria-label": `查看${entry.title}详情`, onClick: () => onOpen(index) },
                react_1.default.createElement("span", { className: "card-image" },
                    react_1.default.createElement("img", { src: `./images/${entry.original}`, alt: entry.title, loading: "lazy", width: "558", height: "558" }),
                    react_1.default.createElement(HoverLens_jsx_1.default, { image: entry.original }),
                    react_1.default.createElement("span", { className: `type-tag${index === 1 || index === 4 ? ' type-blue' : index === 3 ? ' type-green' : index === 5 ? ' type-gold' : ''}` }, entry.kind)),
                react_1.default.createElement("span", { className: "card-copy" },
                    react_1.default.createElement("span", { className: "card-row" },
                        react_1.default.createElement("span", { className: "card-name" }, entry.title),
                        react_1.default.createElement("span", { className: `card-arrow${index === 1 || index === 4 ? ' blue' : ''}`, "aria-hidden": "true" }, "\u2197")),
                    react_1.default.createElement("span", { className: "card-origin" }, "\u94DC\u5B98\u7A91\u4E3B\u9898\u56FE\u9274"),
                    react_1.default.createElement("span", { className: "card-description" }, entry.desc))))),
            react_1.default.createElement("div", { className: "archive-more reveal" },
                react_1.default.createElement("p", null, "\u4ECE\u7EB9\u6837\u540D\u79F0\u8FDB\u5165\u66F4\u5B8C\u6574\u7684\u5386\u53F2\u80CC\u666F\u3001\u5DE5\u827A\u7EBF\u7D22\u4E0E\u8BBE\u8BA1\u8F6C\u8BD1\u3002"),
                react_1.default.createElement("button", { className: "section-cta", type: "button", onClick: () => onNavigate('patterns') },
                    "\u6253\u5F00\u5B8C\u6574\u7EB9\u9970\u6863\u6848 ",
                    react_1.default.createElement("span", null, "\u2197")))));
}

});
