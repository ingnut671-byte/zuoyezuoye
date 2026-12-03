window.__register("/src/components/KilnSection.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = KilnSection;
const react_1 = __importDefault(require("react"));
function KilnSection({ onNavigate }) {
    return react_1.default.createElement("section", { className: "kiln-section", id: "kiln-intro" },
        react_1.default.createElement("div", { className: "section-container kiln-grid" },
            react_1.default.createElement("div", { className: "kiln-copy reveal" },
                react_1.default.createElement("p", { className: "eyebrow" },
                    react_1.default.createElement("span", { className: "eyebrow-line" }),
                    " \u957F\u6C99\u94DC\u5B98\u7A91 \u00B7 CHANGSHA KILN"),
                react_1.default.createElement("h2", null,
                    "\u7A91\u706B\u4E0D\u606F\uFF0C",
                    react_1.default.createElement("br", null),
                    react_1.default.createElement("em", null, "\u8BA9\u5668\u7269\u8D8A\u6D77\u800C\u884C")),
                react_1.default.createElement("p", null, "\u4ECE\u521D\u5510\u53D1\u5C55\uFF0C\u5728\u4E2D\u665A\u5510\u8D70\u5411\u7E41\u76DB\u3002\u94DC\u5B98\u7A91\u4EE5\u4E30\u5BCC\u5668\u5F62\u3001\u91C9\u8272\u548C\u91C9\u4E0B\u5F69\u88C5\u9970\uFF0C\u6210\u4E3A\u5510\u4EE3\u91CD\u8981\u7684\u9676\u74F7\u751F\u4EA7\u4E0E\u5916\u9500\u7A91\u573A\u4E4B\u4E00\u3002"),
                react_1.default.createElement("div", { className: "kiln-mini-stats" },
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("strong", null, "76"),
                        react_1.default.createElement("span", null, "\u5904\u7A91\u7089\u9057\u8FF9")),
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("strong", null, "19"),
                        react_1.default.createElement("span", null, "\u5904\u9ECF\u571F\u77FF\u9057\u8FF9")),
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("strong", null, "41m"),
                        react_1.default.createElement("span", null, "\u9F99\u7A91\u9057\u8FF9\u957F\u5EA6"))),
                react_1.default.createElement("button", { className: "section-cta", type: "button", onClick: () => onNavigate('kiln') },
                    "\u6DF1\u5165\u4E86\u89E3\u94DC\u5B98\u7A91\u5DE5\u827A ",
                    react_1.default.createElement("span", null, "\u2197"))),
            react_1.default.createElement("figure", { className: "kiln-image reveal" },
                react_1.default.createElement("img", { src: "./images/artifact-08.webp", alt: "\u94DC\u5B98\u7A91\u4E3B\u9898\u89C6\u89C9\u56FE", loading: "lazy" }),
                react_1.default.createElement("figcaption", null, "\u82B1\u53F6\u7EB9\u6267\u58F6 \u00B7 \u9879\u76EE\u53C2\u8003\u5668\u7269\u56FE\u50CF"))));
}

});
