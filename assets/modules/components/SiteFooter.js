window.__register("/src/components/SiteFooter.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = SiteFooter;
const react_1 = __importDefault(require("react"));
function SiteFooter({ onNavigate }) {
    const links = [['海上航线', 'voyage'], ['黑石号档案', 'belitung'], ['铜官窑工艺', 'kiln'], ['纹饰图鉴', 'patterns'], ['数字修复', 'restoration'], ['当代再生', 'renaissance']];
    return react_1.default.createElement("footer", { className: "site-footer" },
        react_1.default.createElement("div", { className: "section-container" },
            react_1.default.createElement("div", { className: "footer-columns" },
                react_1.default.createElement("div", { className: "footer-about" },
                    react_1.default.createElement("h2", null, "\u94DC\u5B98\u7A91\u7EB9\u9970\u6570\u5B57\u5316"),
                    react_1.default.createElement("p", { className: "footer-kicker" }, "\u9ED1\u77F3\u53F7\u4E1D\u8DEF\u53D9\u4E8B"),
                    react_1.default.createElement("p", null, "\u4EE5\u9ED1\u77F3\u53F7\u6C89\u8239\u51FA\u6C34\u7684\u5510\u4EE3\u9676\u74F7\u4E3A\u7EBF\u7D22\uFF0C\u63A2\u7D22\u6D77\u4E0A\u8D38\u6613\u3001\u957F\u6C99\u7A91\u5DE5\u827A\u3001\u5668\u7269\u7EB9\u9970\u4E0E\u6570\u5B57\u5316\u518D\u8BBE\u8BA1\u4E4B\u95F4\u7684\u8054\u7CFB\u3002")),
                react_1.default.createElement("div", { className: "footer-meta" },
                    react_1.default.createElement("h3", null, "\u4E13\u9898\u5BFC\u822A"),
                    react_1.default.createElement("div", { className: "footer-explore-links" }, links.map(([label, page]) => react_1.default.createElement("button", { key: page, type: "button", onClick: () => onNavigate(page) },
                        label,
                        " ",
                        react_1.default.createElement("span", null, "\u2197"))))),
                react_1.default.createElement("div", { className: "footer-meta" },
                    react_1.default.createElement("h3", null, "\u9879\u76EE\u8BF4\u660E"),
                    react_1.default.createElement("dl", null,
                        react_1.default.createElement("dt", null, "\u9879\u76EE\u7C7B\u578B"),
                        react_1.default.createElement("dd", null, "\u6570\u5B57\u6587\u535A\u8BFE\u7A0B\u9879\u76EE"),
                        react_1.default.createElement("dt", null, "\u4E3B\u9898\u65B9\u5411"),
                        react_1.default.createElement("dd", null, "\u6D77\u4E0A\u4E1D\u7EF8\u4E4B\u8DEF"),
                        react_1.default.createElement("dt", null, "\u7814\u7A76\u5BF9\u8C61"),
                        react_1.default.createElement("dd", null, "\u9ED1\u77F3\u53F7 \u00B7 \u957F\u6C99\u94DC\u5B98\u7A91"),
                        react_1.default.createElement("dt", null, "\u5448\u73B0\u65B9\u5F0F"),
                        react_1.default.createElement("dd", null, "\u6570\u5B57\u6863\u6848\u4E0E\u89C6\u89C9\u518D\u8BBE\u8BA1")))),
            react_1.default.createElement("div", { className: "footer-bottom" },
                react_1.default.createElement("span", null, "\u00A9 2026 \u94DC\u5B98\u7A91\u7EB9\u9970\u6570\u5B57\u5316\u9879\u76EE \u00B7 \u8BFE\u7A0B\u4F5C\u4E1A"),
                react_1.default.createElement("span", null, "\u5510 \u00B7 \u94DC\u5B98\u7A91 \u00B7 \u9ED1\u77F3\u53F7 \u00B7 \u6D77\u4E0A\u4E1D\u7EF8\u4E4B\u8DEF"))));
}

});
