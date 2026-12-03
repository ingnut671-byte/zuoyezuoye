window.__register("/src/components/SiteHeader.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const links = [['故事', 'story'], ['图鉴', 'archive'], ['修复', 'process'], ['再生', 'design'], ['互动', 'lab'], ['护照', 'passport']];
class SiteHeader extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { menuOpen: false };
        this.go = (e, id) => { e.preventDefault(); this.setState({ menuOpen: false }); this.props.onSection(id); };
    }
    render() { const { menuOpen: open } = this.state; return react_1.default.createElement("header", { className: "site-header", id: "siteHeader" },
        react_1.default.createElement("a", { className: "brand", href: "#top", onClick: e => this.go(e, 'top') },
            react_1.default.createElement("span", { className: "brand-stroke" }),
            "\u94DC\u5B98\u7A91 ",
            react_1.default.createElement("span", { className: "brand-dot" }, "\u00B7"),
            " \u9ED1\u77F3\u53F7"),
        react_1.default.createElement("button", { className: "menu-toggle", type: "button", "aria-label": open ? '关闭导航菜单' : '打开导航菜单', "aria-expanded": open, "aria-controls": "siteNav", onClick: () => this.setState({ menuOpen: !open }) },
            react_1.default.createElement("span", null),
            react_1.default.createElement("span", null),
            react_1.default.createElement("span", null)),
        react_1.default.createElement("nav", { className: `site-nav${open ? ' open' : ''}`, id: "siteNav", "aria-label": "\u4E3B\u5BFC\u822A" }, links.map(([label, id]) => react_1.default.createElement("a", { key: id, href: `#${id}`, "data-section": id, onClick: e => this.go(e, id) }, label)))); }
}
exports.default = SiteHeader;

});
