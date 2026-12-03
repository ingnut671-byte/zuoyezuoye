window.__register("/src/components/DesignSection.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = DesignSection;
const react_1 = __importDefault(require("react"));
function DesignSection({ onNavigate }) {
    return react_1.default.createElement("section", { className: "design-section", id: "design" },
        react_1.default.createElement("div", { className: "section-container" },
            react_1.default.createElement("div", { className: "section-heading reveal" },
                react_1.default.createElement("div", null,
                    react_1.default.createElement("p", { className: "eyebrow" },
                        react_1.default.createElement("span", { className: "eyebrow-line" }),
                        " \u7EB9\u6837\u518D\u751F \u00B7 PATTERN RENAISSANCE"),
                    react_1.default.createElement("h2", null, "\u4F20\u7EDF\u7EB9\u6837\uFF0C\u73B0\u4EE3\u518D\u8BBE\u8BA1")),
                react_1.default.createElement("p", { className: "section-aside" }, "\u8BA9\u5343\u5E74\u7EB9\u7406\u8FDB\u5165\u5F53\u4EE3\u751F\u6D3B")),
            react_1.default.createElement("div", { className: "design-grid" },
                react_1.default.createElement("article", { className: "design-card reveal" },
                    react_1.default.createElement("div", { className: "design-image design-image-1" },
                        react_1.default.createElement("img", { src: "./images/restore-bowl-clean.webp", alt: "\u5355\u72EC\u9648\u5217\u7684\u661F\u6591\u91C9\u8336\u7897\uFF0C\u6DF1\u8272\u5C55\u9648\u80CC\u666F", loading: "lazy" })),
                    react_1.default.createElement("div", { className: "design-text" },
                        react_1.default.createElement("h3", null, "\u94DC\u5B98\u7A91\u7EB9\u9970\u00B7\u793C\u54C1\u5957\u88C5"),
                        react_1.default.createElement("p", null, "\u5C06\u5377\u8349\u3001\u82B1\u5349\u7B49\u7EB9\u6837\u63D0\u53D6\u4E3A\u8FB9\u9970\u4E0E\u56FE\u5F62\u5355\u5143\uFF0C\u5EF6\u5C55\u81F3\u8336\u5668\u3001\u7EC7\u7269\u3001\u5305\u88C5\u4E0E\u6587\u5177\u3002"))),
                react_1.default.createElement("article", { className: "design-card reveal" },
                    react_1.default.createElement("div", { className: "design-image design-image-2" },
                        react_1.default.createElement("img", { src: "./images/pattern-2.webp", alt: "\u9752\u91C9\u91C9\u4E0B\u5F69\u7EB9\u9970\u89C6\u89C9", loading: "lazy" })),
                    react_1.default.createElement("div", { className: "design-text" },
                        react_1.default.createElement("h3", null, "\u9ED1\u77F3\u00B7\u5F52\u6765\u2014\u2014\u5510\u4EE3\u4E1D\u8DEF\u6587\u660E\u5C55"),
                        react_1.default.createElement("p", null, "\u4EE5\u6D77\u8DEF\u3001\u5668\u7269\u8F6E\u5ED3\u548C\u8054\u73E0\u5F0F\u6784\u56FE\u7EC4\u7EC7\u5C55\u89C8\u89C6\u89C9\uFF0C\u5F62\u6210\u6D77\u62A5\u3001\u5BFC\u89C6\u4E0E\u5C55\u7B7E\u7684\u7EDF\u4E00\u7CFB\u7EDF\u3002"))),
                react_1.default.createElement("article", { className: "design-card reveal" },
                    react_1.default.createElement("div", { className: "design-image design-image-3" },
                        react_1.default.createElement("img", { src: "./images/pattern-5.webp", alt: "\u6570\u5B57\u6587\u535A\u7EB9\u9970\u56FE\u9274\u89C6\u89C9", loading: "lazy" })),
                    react_1.default.createElement("div", { className: "design-text" },
                        react_1.default.createElement("h3", null, "\u6570\u5B57\u6587\u535A\u00B7\u7EB9\u9970\u56FE\u9274"),
                        react_1.default.createElement("p", null, "\u628A\u7EB9\u6837\u62C6\u89E3\u4E3A\u53EF\u653E\u5927\u3001\u53EF\u68C0\u7D22\u7684\u89C6\u89C9\u5355\u5143\uFF0C\u652F\u6301\u5206\u7C7B\u6D4F\u89C8\u4E0E\u8DE8\u5A92\u4ECB\u5E94\u7528\u3002")))),
            react_1.default.createElement("div", { className: "manifesto reveal" },
                react_1.default.createElement("span", { className: "manifesto-line" }),
                react_1.default.createElement("blockquote", null, "\u201C\u7EB9\u4EE5\u8F7D\u9053\uFF0C\u5668\u4EE5\u4F20\u60C5\u201D"),
                react_1.default.createElement("p", null, "\u4ECE\u5386\u53F2\u56FE\u50CF\u5230\u5F53\u4EE3\u89C6\u89C9\u7684\u518D\u8BBE\u8BA1\u5B9E\u8DF5"),
                react_1.default.createElement("button", { className: "section-cta", type: "button", onClick: () => onNavigate('renaissance') },
                    "\u8FDB\u5165\u5F53\u4EE3\u518D\u751F \u00B7 \u7EB9\u6837\u5DE5\u4F5C\u574A ",
                    react_1.default.createElement("span", null, "\u2197")))));
}

});
