window.__register("/src/components/DeepSea.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompassMenu = exports.DeepSea = void 0;
exports.DiveEntry = DiveEntry;
const react_1 = __importDefault(require("react"));
const SiltBrush_jsx_1 = require("./SiltBrush.jsx");
const progress_js_1 = require("../data/progress.js");
const shards = [
    { x: 16, y: 72, r: -24, name: '口沿弧线', desc: '沿弧形边缘辨认器物口沿与装饰边框。' },
    { x: 36, y: 44, r: 31, name: '花叶笔迹', desc: '深色笔迹与暖黄底色形成鲜明对比。' },
    { x: 57, y: 78, r: -15, name: '花瓣线条', desc: '观察细密的放射线与相邻碎片的衔接。' },
    { x: 79, y: 49, r: 48, name: '釉色区域', desc: '从可见图像中比较深浅、色彩与轮廓。' },
    { x: 85, y: 73, r: -32, name: '边缘纹饰', desc: '通过边缘曲线寻找可能的拼合位置。' }
];
const img = i => `./images/dive-shard-${i + 1}.webp`;
const layout = () => shards.map(s => ({ ...s, x: Math.max(12, Math.min(88, s.x + (Math.random() - .5) * 10)), y: Math.max(35, Math.min(80, s.y + (Math.random() - .5) * 12)) }));
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function DiveEntry({ onDive }) { return react_1.default.createElement("section", { className: "dive-entry" },
    react_1.default.createElement("div", { className: "section-container dive-entry-inner" },
        react_1.default.createElement("div", null,
            react_1.default.createElement("p", { className: "detail-kicker" }, "FIELD NOTES / 01 \u00B7 \u6C34\u4E0B\u8003\u53E4\u4E92\u52A8"),
            react_1.default.createElement("h2", null, "\u6C89\u6D77\u5BFB\u74F7"),
            react_1.default.createElement("p", null, "\u6CBF\u7740\u63A2\u7167\u706F\u7684\u5149\u675F\uFF0C\u5728\u6C89\u8239\u9057\u8FF9\u4E2D\u5BFB\u627E\u4E94\u679A\u74F7\u7247\u3002\u6BCF\u4E00\u6B21\u53D1\u73B0\uFF0C\u90FD\u662F\u91CD\u7EC4\u7EB9\u6837\u7684\u7EBF\u7D22\u3002"),
            react_1.default.createElement("button", { className: "dive-cta", onClick: onDive },
                "\u6F5C\u5165\u6D77\u5E95 ",
                react_1.default.createElement("span", null, "\u2198"))),
        react_1.default.createElement("div", { className: "dive-entry-art", "aria-hidden": "true" },
            react_1.default.createElement("div", { className: "entry-orbit" }),
            react_1.default.createElement("img", { src: img(1), alt: "" }),
            react_1.default.createElement("span", null, "05 / FRAGMENTS")))); }
class DeepSea extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { found: (0, progress_js_1.load)('dive-fragments', []).filter(i => Number.isInteger(i) && i >= 0 && i < 5), hint: null, last: null, started: false, awaken: false, round: 0, depth: 0, positions: layout(), cleaning: null, cleared: [] };
        this.bindScene = el => { if (el) {
            el.onpointermove = this.move;
            el.onpointerdown = this.move;
        } };
        this.bindSilt = el => { if (el) {
            el.onpointerdown = e => { el.setPointerCapture(e.pointerId); this.cleanAt(e); };
            el.onpointermove = this.cleanAt;
        } };
        this.move = e => { const el = e.currentTarget, b = el.getBoundingClientRect(); el.style.setProperty('--light-x', `${Math.max(0, Math.min(100, (e.clientX - b.left) / b.width * 100))}%`); el.style.setProperty('--light-y', `${Math.max(0, Math.min(100, (e.clientY - b.top) / b.height * 100))}%`); };
        this.cleanAt = e => { if (e.type === 'pointermove' && !e.buttons)
            return; const b = e.currentTarget.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 8, y = (e.clientY - b.top) / b.height * 8; this.setState(s => ({ cleared: [...new Set([...s.cleared, ...Array.from({ length: 64 }, (_, i) => i).filter(i => Math.hypot(i % 8 + .5 - x, Math.floor(i / 8) + .5 - y) < 1.7)])] })); };
        this.inspect = i => { if (!this.state.found.includes(i))
            this.setState({ cleaning: i, cleared: [] }); };
        this.collect = i => { if (!this.state.started || this.state.found.includes(i))
            return; const found = [...this.state.found, i]; this.setState({ found, hint: null, last: i, cleaning: null, cleared: [] }); (0, progress_js_1.save)('dive-fragments', found); if (found.length === 5)
            (0, progress_js_1.award)('dive'); };
        this.reset = () => { this.setState(s => ({ found: [], hint: null, last: null, started: false, depth: 0, awaken: false, round: s.round + 1, positions: layout(), cleaning: null, cleared: [] })); (0, progress_js_1.save)('dive-fragments', []); };
    }
    render() {
        const { found, hint, last, started, awaken, round, depth, positions, cleaning, cleared } = this.state, done = found.length === 5;
        return react_1.default.createElement("section", { className: "deep-sea", id: "deep-sea", "aria-labelledby": "dive-title" },
            react_1.default.createElement("div", { className: "dive-heading" },
                react_1.default.createElement("div", null,
                    react_1.default.createElement("p", { className: "detail-kicker" }, "FIELD EXERCISE / 01 \u00B7 UNDERWATER DISCOVERY"),
                    react_1.default.createElement("h2", { id: "dive-title" }, "\u6C89\u6D77\u5BFB\u74F7"),
                    react_1.default.createElement("p", null, "\u79FB\u52A8\u63A2\u7167\u706F\u5BFB\u627E\u74F7\u7247\uFF0C\u7167\u4EAE\u788E\u7247\u540E\u70B9\u51FB\uFF0C\u64E6\u62ED\u6CE5\u6C99\u5E76\u8BB0\u5F55\u56FE\u50CF\u7EBF\u7D22\u3002")),
                react_1.default.createElement("div", { className: "dive-count" },
                    react_1.default.createElement("strong", null, String(found.length).padStart(2, '0')),
                    react_1.default.createElement("span", null,
                        "/ 05",
                        react_1.default.createElement("br", null),
                        "\u5DF2\u8BB0\u5F55"))),
            react_1.default.createElement("div", { className: `dive-scene ${started ? 'is-diving' : ''} ${done ? 'dive-complete' : ''}`, ref: this.bindScene, style: { '--depth': depth / 2 } },
                react_1.default.createElement("div", { className: "dive-bg" }),
                react_1.default.createElement("div", { className: "depth-meter", "aria-hidden": "true" },
                    react_1.default.createElement("span", { style: { height: `${depth * 50}%` } })),
                react_1.default.createElement("div", { className: "dive-sand" }),
                react_1.default.createElement("div", { className: "dive-beams", "aria-hidden": "true" }),
                react_1.default.createElement("div", { className: "dive-dust", "aria-hidden": "true" }, Array.from({ length: 19 }, (_, i) => react_1.default.createElement("i", { key: i, style: { left: `${(i * 37 + 11) % 100}%`, top: `${(i * 19 + 7) % 100}%`, animationDelay: `${-(i % 7)}s`, width: `${2 + i % 3}px`, height: `${2 + i % 3}px` } }))),
                react_1.default.createElement("div", { className: "dive-darkness", "aria-hidden": "true" }),
                react_1.default.createElement("div", { className: "dive-hud" },
                    react_1.default.createElement("span", null,
                        react_1.default.createElement("i", null),
                        " ",
                        done ? '记录完成' : 'BELITUNG / 观察区'),
                    react_1.default.createElement("span", null, "\u6A21\u62DF\u6C34\u4E0B\u8C03\u67E5")),
                started && positions.map((shard, i) => react_1.default.createElement("button", { key: i, type: "button", disabled: found.includes(i), className: `dive-shard ${found.includes(i) ? 'found' : ''} ${hint === i ? 'hinted' : ''}`, style: { left: `${shard.x}%`, top: `${shard.y}%`, '--shard-r': `${shard.r}deg` }, "aria-label": `记录碎片 ${i + 1}：${shard.name}`, onFocus: e => { const el = e.currentTarget.closest('.dive-scene'); el.style.setProperty('--light-x', `${shard.x}%`); el.style.setProperty('--light-y', `${shard.y}%`); }, onClick: () => this.inspect(i) },
                    react_1.default.createElement("img", { src: img(i), alt: "" }),
                    react_1.default.createElement("span", { className: "shard-ring" }),
                    react_1.default.createElement("span", { className: "shard-silt", "aria-hidden": "true" }, Array.from({ length: 6 }, (_, j) => react_1.default.createElement("i", { key: j, style: { '--silt-angle': `${j * 60}deg` } }))),
                    react_1.default.createElement("span", { className: "shard-label" },
                        "0",
                        i + 1))),
                (!started || done) && react_1.default.createElement("div", { className: "dive-overlay" },
                    react_1.default.createElement("div", { className: "dive-overlay-inner" },
                        react_1.default.createElement("p", null, done ? 'DISCOVERY COMPLETE' : 'DIVE / 01'),
                        react_1.default.createElement("h3", null, done ? '五枚碎片，重见天日' : depth === 0 ? '从海面缓缓下潜' : depth === 1 ? '发现沉船轮廓' : '光束之下，千年线索'),
                        react_1.default.createElement("p", null, done ? '已完成模拟记录，海底探索印章已解锁。' : depth === 0 ? '穿过浅海，进入水下观察区。' : depth === 1 ? '沿着沉船遗迹寻找器物的线索。' : '移动鼠标或手指，照亮瓷片，再擦拭泥沙。'),
                        react_1.default.createElement("button", { className: "dive-cta", onClick: () => done ? this.reset() : depth < 2 ? this.setState({ depth: depth + 1 }) : this.setState({ started: true }) },
                            done ? '重新探索' : depth === 0 ? '开始下潜' : depth === 1 ? '接近沉船' : '开启探照灯',
                            " ",
                            react_1.default.createElement("span", null, "\u2198")))),
                react_1.default.createElement("div", { className: "dive-scene-footer" },
                    react_1.default.createElement("span", null, "\u89C2\u5BDF\u6A21\u5F0F / \u4E0D\u9650\u65F6"),
                    react_1.default.createElement("span", null, "\u79FB\u52A8\u5149\u675F \u00B7 \u70B9\u51FB\u6E05\u7406"))),
            cleaning !== null && react_1.default.createElement("div", { className: "silt-workbench", role: "region", "aria-label": "\u6CE5\u6C99\u6E05\u7406" },
                react_1.default.createElement("div", { className: "silt-heading" },
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("p", { className: "detail-kicker" },
                            "FIELD RECORD / 0",
                            cleaning + 1),
                        react_1.default.createElement("h3", null, shards[cleaning].name),
                        react_1.default.createElement("p", null, "\u6309\u4F4F\u9F20\u6807\u6216\u62D6\u52A8\u624B\u6307\uFF0C\u64E6\u53BB\u6CE5\u6C99\u3002")),
                    react_1.default.createElement("button", { className: "quiet-button", onClick: () => this.setState({ cleaning: null }) }, "\u5173\u95ED \u00D7")),
                react_1.default.createElement(SiltBrush_jsx_1.SiltBrush, { key: cleaning, ref: el => this.brush = el, src: img(cleaning), name: shards[cleaning].name, onProgress: p => this.setState({ cleared: Array.from({ length: Math.round(p * 64 / 100) }, (_, i) => i) }) }),
                react_1.default.createElement("div", { className: "silt-progress" },
                    react_1.default.createElement("span", { style: { width: `${cleared.length / 64 * 100}%` } })),
                react_1.default.createElement("div", { className: "silt-actions" },
                    react_1.default.createElement("span", { role: "status" },
                        "\u6E05\u7406\u8FDB\u5EA6 ",
                        Math.round(cleared.length / 64 * 100),
                        "%"),
                    react_1.default.createElement("button", { className: "quiet-button", onClick: () => this.brush?.assist() }, "\u8F85\u52A9\u64E6\u62ED"),
                    react_1.default.createElement("button", { className: "dive-cta", disabled: cleared.length < 48, onClick: () => this.collect(cleaning) }, "\u8BB0\u5F55\u788E\u7247 \u2197"))),
            react_1.default.createElement("div", { className: "dive-tray" },
                react_1.default.createElement("div", { className: "dive-tray-title" },
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("p", { className: "detail-kicker" }, "RECOVERY LOG"),
                        react_1.default.createElement("h3", null, "\u788E\u7247\u8BB0\u5F55")),
                    react_1.default.createElement("div", { className: "dive-tools" },
                        react_1.default.createElement("button", { disabled: !started || done, className: "quiet-button", onClick: () => { const i = shards.findIndex((_, i) => !found.includes(i)); this.setState({ hint: i }); const el = document.querySelector('.dive-scene'); el?.style.setProperty('--light-x', `${positions[i].x}%`); el?.style.setProperty('--light-y', `${positions[i].y}%`); } }, "\u7EBF\u7D22\u63D0\u793A"),
                        react_1.default.createElement("button", { className: "quiet-button", onClick: this.reset }, "\u91CD\u7F6E \u21BB"))),
                react_1.default.createElement("div", { className: "shard-tray" }, shards.map((shard, i) => react_1.default.createElement("div", { key: i, className: `shard-slot ${found.includes(i) ? 'filled' : ''}` },
                    react_1.default.createElement("span", null,
                        "0",
                        i + 1),
                    found.includes(i) ? react_1.default.createElement("img", { src: img(i), alt: shard.name }) : react_1.default.createElement("i", { "aria-hidden": "true" }, "\u25C7"),
                    react_1.default.createElement("small", null, found.includes(i) ? shard.name : '待发现')))),
                react_1.default.createElement("p", { className: "dive-log", role: "status" }, hint !== null ? '留意海底闪动的铜金色轮廓。' : last !== null ? `已记录 ${shards[last].name} · ${shards[last].desc}` : '每一块瓷片都提供器形或纹样的观察线索。'),
                done && react_1.default.createElement("div", { className: "dive-result" },
                    react_1.default.createElement("button", { className: `awaken-preview ${awaken ? 'awakened' : ''}`, onClick: () => this.setState({ awaken: !awaken }), "aria-pressed": awaken, "aria-label": "\u5207\u6362\u5668\u7269\u539F\u56FE\u4E0E\u7EB9\u6837\u63D0\u53D6\u793A\u610F" },
                        react_1.default.createElement("img", { src: "./images/puzzle-board.webp", alt: "\u5B8C\u6574\u9EC4\u5730\u82B1\u53F6\u7EB9\u7897\u53C2\u8003\u56FE" }),
                        react_1.default.createElement("img", { src: "./images/stage-vector.webp", alt: "\u7EB9\u6837\u63D0\u53D6\u793A\u610F" }),
                        react_1.default.createElement("span", null, awaken ? '原图 ↺' : '纹样苏醒 ↗')),
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("p", { className: "detail-kicker" }, "NEXT / FROM DISCOVERY TO RESTORATION"),
                        react_1.default.createElement("h3", null, "\u4ECE\u53D1\u73B0\u5230\u91CD\u7EC4"),
                        react_1.default.createElement("p", null, "\u5BF9\u7167\u5B8C\u6574\u5668\u7269\u56FE\u50CF\uFF0C\u7EE7\u7EED\u8FDB\u884C\u6570\u5B57\u4FEE\u590D\u89C2\u5BDF\u6216\u788E\u74F7\u62FC\u5408\u7EC3\u4E60\u3002"),
                        react_1.default.createElement("div", { className: "dive-next" },
                            react_1.default.createElement("button", { className: "dive-cta", onClick: this.props.onRestore }, "\u8FDB\u5165\u6570\u5B57\u4FEE\u590D \u2197"),
                            react_1.default.createElement("button", { className: "quiet-button", onClick: this.props.onPuzzle }, "\u788E\u74F7\u62FC\u5408 \u2197")))),
                react_1.default.createElement("p", { className: "tool-note" }, "\u6559\u5B66\u6A21\u62DF\uFF1A\u573A\u666F\u4E3A\u6C1B\u56F4\u793A\u610F\uFF0C\u4E94\u679A\u788E\u7247\u7531\u9879\u76EE\u53C2\u8003\u7897\u56FE\u50CF\u5206\u5272\u751F\u6210\uFF0C\u5E76\u975E\u771F\u5B9E\u51FA\u6C34\u788E\u7247\u3002\u771F\u5B9E\u6C34\u4E0B\u8003\u53E4\u9700\u4E13\u4E1A\u56E2\u961F\u539F\u4F4D\u8BB0\u5F55\u3001\u4FDD\u62A4\u4E0E\u7814\u7A76\u3002")));
    }
}
exports.DeepSea = DeepSea;
class CompassMenu extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { open: false };
    }
    render() { const { open } = this.state; const items = [['寻瓷', '◈', this.props.onDive], ['图鉴', '▤', () => this.props.onNavigate('patterns')], ['护照', '◎', () => this.props.onSection('passport')], ['顶部', '↑', () => window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })]]; return react_1.default.createElement("div", { className: `compass-menu ${open ? 'expanded' : ''}`, onKeyDown: e => { if (e.key === 'Escape')
            this.setState({ open: false }); } },
        react_1.default.createElement("div", { className: "compass-actions", "aria-hidden": !open }, items.map(([name, symbol, fn], i) => react_1.default.createElement("button", { key: name, tabIndex: open ? 0 : -1, style: { '--menu-i': i }, onClick: () => { this.setState({ open: false }); fn(); } },
            react_1.default.createElement("i", null, symbol),
            react_1.default.createElement("span", null, name)))),
        react_1.default.createElement("button", { className: "compass-trigger", "aria-label": open ? '关闭快捷菜单' : '展开罗盘快捷菜单', "aria-expanded": open, onClick: () => this.setState({ open: !open }) },
            react_1.default.createElement("svg", { viewBox: "0 0 40 40", "aria-hidden": "true" },
                react_1.default.createElement("circle", { cx: "20", cy: "20", r: "16", fill: "none", stroke: "currentColor", strokeDasharray: "1 3" }),
                react_1.default.createElement("path", { d: "M20 6L24 20 20 17 16 20Z M20 34L16 20 20 23 24 20Z", fill: "none", stroke: "currentColor", strokeWidth: "1.2" })))); }
}
exports.CompassMenu = CompassMenu;

});
