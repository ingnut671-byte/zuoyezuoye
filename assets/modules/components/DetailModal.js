window.__register("/src/components/DetailModal.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const patterns_js_1 = require("../data/patterns.js");
const ExhibitTools_jsx_1 = require("./ExhibitTools.jsx");
class DetailModal extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.closeButton = { current: null };
        this.onKeyDown = (event) => { const { index, onChange, onClose } = this.props; if (event.key === 'Escape') {
            event.preventDefault();
            onClose();
        } if (event.target.tagName !== 'INPUT' && event.key === 'ArrowRight') {
            event.preventDefault();
            onChange((index + 1) % patterns_js_1.entries.length);
        } if (event.target.tagName !== 'INPUT' && event.key === 'ArrowLeft') {
            event.preventDefault();
            onChange((index + patterns_js_1.entries.length - 1) % patterns_js_1.entries.length);
        } if (event.key === 'Tab') {
            const controls = [...document.querySelectorAll(".modal-panel button:not([disabled])")];
            const first = controls[0], last = controls[controls.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last?.focus();
            }
            else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first?.focus();
            }
        } };
    }
    componentDidMount() { document.body.classList.add('modal-open'); this.closeButton.current?.focus(); document.addEventListener('keydown', this.onKeyDown); }
    componentWillUnmount() { document.body.classList.remove('modal-open'); document.removeEventListener('keydown', this.onKeyDown); }
    render() {
        const { entry, index, onClose, onChange } = this.props;
        return react_1.default.createElement("div", { className: "modal-backdrop", id: "detailModal", role: "presentation", onMouseDown: (event) => { if (event.target === event.currentTarget)
                onClose(); } },
            react_1.default.createElement("div", { className: "modal-panel", role: "dialog", "aria-modal": "true", "aria-labelledby": "modalTitle", "aria-describedby": "modalDesc" },
                react_1.default.createElement("div", { className: "modal-header" },
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("p", { id: "modalCategory", className: "modal-category" },
                            entry.kind,
                            " \u00B7 \u94DC\u5B98\u7A91\u4E3B\u9898\u56FE\u9274"),
                        react_1.default.createElement("h2", { id: "modalTitle" }, entry.title),
                        react_1.default.createElement("p", { id: "modalDesc" }, entry.desc)),
                    react_1.default.createElement("button", { className: "modal-close", ref: (el) => { this.closeButton.current = el; }, id: "modalClose", "aria-label": "\u5173\u95ED\u7EB9\u9970\u8BE6\u60C5\u5F39\u7A97", type: "button", onClick: onClose }, "\u00D7")),
                react_1.default.createElement("div", { className: "modal-comparison" },
                    react_1.default.createElement("figure", { className: "compare-item" },
                        react_1.default.createElement("img", { id: "modalOriginal", src: `./images/${entry.original}`, alt: `${entry.title}的项目图像` }),
                        react_1.default.createElement("figcaption", null, "\u56FE\u50CF\u89C2\u5BDF")),
                    react_1.default.createElement("figure", { className: "compare-item repaired" },
                        react_1.default.createElement("div", { className: "repair-grid", "aria-hidden": "true" }),
                        react_1.default.createElement("img", { id: "modalRepaired", src: `./images/${entry.original}`, alt: `${entry.title}的同一器物灰度观察` }),
                        react_1.default.createElement("figcaption", null, "\u540C\u4E00\u5668\u7269\u7070\u5EA6\u89C2\u5BDF"))),
                react_1.default.createElement(ExhibitTools_jsx_1.Observation, { key: index, entry: entry, index: index }),
                react_1.default.createElement("div", { className: "modal-reading" },
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("span", null, "\u7EB9\u6837\u89C2\u5BDF"),
                        react_1.default.createElement("p", null, entry.reading || entry.longDesc)),
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("span", null, "\u5F53\u4EE3\u8F6C\u8BD1"),
                        react_1.default.createElement("p", null, entry.application || '可将纹样结构整理为可重复使用的图形单元。')),
                    react_1.default.createElement("small", null, "\u8BF4\u660E\uFF1A\u53F3\u4FA7\u4E3A\u540C\u4E00\u56FE\u50CF\u7684\u7070\u5EA6\u89C2\u5BDF\u6548\u679C\uFF0C\u4EC5\u7528\u4E8E\u8BC6\u522B\u660E\u6697\u3001\u8F6E\u5ED3\u4E0E\u7B14\u8FF9\uFF0C\u5E76\u975E\u4FEE\u590D\u7ED3\u679C\u3002")),
                react_1.default.createElement("div", { className: "modal-footer" },
                    react_1.default.createElement("button", { type: "button", onClick: () => onChange((index + patterns_js_1.entries.length - 1) % patterns_js_1.entries.length) }, "\u2190 \u4E0A\u4E00\u6B3E"),
                    react_1.default.createElement("span", { className: "modal-counter" },
                        String(index + 1).padStart(2, '0'),
                        " / ",
                        String(patterns_js_1.entries.length).padStart(2, '0')),
                    react_1.default.createElement("button", { type: "button", onClick: () => onChange((index + 1) % patterns_js_1.entries.length) }, "\u4E0B\u4E00\u6B3E \u2192"))));
    }
}
exports.default = DetailModal;

});
