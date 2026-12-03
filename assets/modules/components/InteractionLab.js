window.__register("/src/components/InteractionLab.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const patterns_js_1 = require("../data/patterns.js");
const progress_js_1 = require("../data/progress.js");
const solved = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const initial = [4, 1, 6, 3, 0, 8, 2, 7, 5];
const questions = [
    { index: 1, options: ['花卉纹', '文字纹', '禽鸟纹', '动物纹'], answer: '文字纹' },
    { index: 4, options: ['几何复合纹', '人物纹', '禽鸟纹', '花卉纹'], answer: '禽鸟纹' },
    { index: 5, options: ['动物纹', '文字纹', '花卉纹', '人物纹'], answer: '动物纹' },
    { index: 2, options: ['禽鸟纹', '动物纹', '人物纹', '几何复合纹'], answer: '几何复合纹' },
    { index: 7, options: ['文字纹', '花卉纹', '人物纹', '禽鸟纹'], answer: '花卉纹' }
];
class InteractionLab extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { tab: 'puzzle', tiles: initial.slice(), selected: null, moves: 0, q: 0, answer: null, score: 0, finished: false };
        this.swap = (i) => { this.setState(s => { if (s.tiles.every((v, k) => v === k))
            return null; if (s.selected === null)
            return { selected: i }; if (s.selected === i)
            return { selected: null }; const tiles = s.tiles.slice(); [tiles[i], tiles[s.selected]] = [tiles[s.selected], tiles[i]]; return { tiles, selected: null, moves: s.moves + 1 }; }, () => { if (this.state.tiles.every((v, i) => v === i))
            (0, progress_js_1.award)('puzzle'); }); };
        this.bindGrid = el => { if (this.puzzleGrid === el)
            return; this.puzzleGrid = el; if (!el)
            return; el.addEventListener('pointerdown', this.nativeDown); el.addEventListener('pointermove', this.nativeMove); el.addEventListener('pointerup', this.nativeUp); el.addEventListener('pointercancel', this.nativeCancel); };
        this.nativeDown = e => { const t = e.target.closest('.puzzle-tile'); if (t && !t.disabled)
            this.dragStart({ button: e.button, clientX: e.clientX, clientY: e.clientY, pointerId: e.pointerId, currentTarget: t }, +t.dataset.tileIndex); };
        this.nativeMove = e => { if (this.drag)
            this.dragMove({ clientX: e.clientX, clientY: e.clientY, currentTarget: this.drag.el }); };
        this.nativeUp = e => { if (this.drag)
            this.dragEnd({ clientX: e.clientX, clientY: e.clientY, currentTarget: this.drag.el }); };
        this.nativeCancel = () => { this.drag?.el.classList.remove('tile-dragging'); this.drag = null; };
        this.dragStart = (e, i) => { if (e.button !== 0)
            return; this.drag = { i, x: e.clientX, y: e.clientY, id: e.pointerId, el: e.currentTarget }; e.currentTarget.setPointerCapture?.(e.pointerId); };
        this.dragMove = (e) => { if (!this.drag)
            return; const d = this.drag; if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 9) {
            d.moved = true;
            e.currentTarget.classList.add('tile-dragging');
            e.currentTarget.style.setProperty('--drag-x', `${e.clientX - d.x}px`);
            e.currentTarget.style.setProperty('--drag-y', `${e.clientY - d.y}px`);
        } };
        this.dragEnd = (e) => { const d = this.drag; this.drag = null; e.currentTarget.classList.remove('tile-dragging'); if (!d?.moved)
            return; this.suppressClick = true; setTimeout(() => this.suppressClick = false, 250); const box = this.puzzleGrid.getBoundingClientRect(); const col = Math.floor((e.clientX - box.left) / box.width * 3), row = Math.floor((e.clientY - box.top) / box.height * 3); const j = row * 3 + col; if (col >= 0 && col < 3 && row >= 0 && row < 3 && j !== d.i) {
            this.setState({ selected: d.i }, () => this.swap(j));
        } };
        this.resetPuzzle = () => { const tiles = solved.slice(); for (let i = 8; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
        } if (tiles.every((v, i) => v === i))
            [tiles[0], tiles[1]] = [tiles[1], tiles[0]]; this.setState({ tiles, selected: null, moves: 0 }); };
        this.choose = (answer) => this.setState(s => s.answer !== null ? null : { answer, score: s.score + (answer === questions[s.q].answer ? 1 : 0) });
        this.next = () => this.setState(s => s.answer === null ? null : s.q === questions.length - 1 ? { finished: true } : { q: s.q + 1, answer: null });
    }
    componentDidUpdate(prevProps, prevState) {
        if (this.state.moves !== prevState.moves + 1 || !this.puzzleGrid || matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate)
            return;
        const nodes = [...this.puzzleGrid.querySelectorAll('.puzzle-tile')];
        const rects = nodes.map(n => n.getBoundingClientRect());
        this.state.tiles.forEach((tile, i) => { const old = prevState.tiles.indexOf(tile); if (old === i || !nodes[i] || !rects[old])
            return; const dx = rects[old].left - rects[i].left, dy = rects[old].top - rects[i].top; nodes[i].getAnimations().forEach(a => a.cancel()); nodes[i].animate([{ transform: `translate(${dx}px,${dy}px) scale(.91)`, opacity: .8 }, { transform: 'translate(0,0) scale(1)', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.75,.2,1)' }); });
    }
    render() {
        const s = this.state, complete = s.tiles.every((v, i) => v === i), question = questions[s.q], entry = patterns_js_1.entries[question.index];
        return react_1.default.createElement("section", { className: "lab-section", id: "lab" },
            react_1.default.createElement("div", { className: "section-container" },
                react_1.default.createElement("div", { className: "section-heading reveal" },
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("p", { className: "eyebrow" },
                            react_1.default.createElement("span", { className: "eyebrow-line" }),
                            " \u9986\u5185\u4E92\u52A8 \u00B7 INTERACTIVE LAB"),
                        react_1.default.createElement("h2", null, "\u505A\u4E00\u6B21\u6570\u5B57\u6587\u7269\u7814\u7A76\u5458")),
                    react_1.default.createElement("p", { className: "section-aside" }, "\u4ECE\u89C2\u5BDF\u5230\u91CD\u7EC4\uFF0C\u8BFB\u61C2\u5668\u7269\u4E0A\u7684\u7EB9\u6837")),
                react_1.default.createElement("div", { className: "lab-tabs reveal", role: "group", "aria-label": "\u9009\u62E9\u4E92\u52A8\u5C0F\u6E38\u620F" },
                    react_1.default.createElement("button", { type: "button", "aria-pressed": s.tab === 'puzzle', onClick: () => this.setState({ tab: 'puzzle' }) },
                        react_1.default.createElement("small", null, "01 / REASSEMBLY"),
                        " \u788E\u74F7\u62FC\u5408 ",
                        react_1.default.createElement("span", null, "\u2197")),
                    react_1.default.createElement("button", { type: "button", "aria-pressed": s.tab === 'quiz', onClick: () => this.setState({ tab: 'quiz' }) },
                        react_1.default.createElement("small", null, "02 / PATTERN STUDY"),
                        " \u7EB9\u6837\u8BC6\u522B ",
                        react_1.default.createElement("span", null, "\u2197"))),
                s.tab === 'puzzle' ? react_1.default.createElement("div", { className: "lab-panel", key: "puzzle" },
                    react_1.default.createElement("div", { className: "lab-workspace" },
                        react_1.default.createElement("div", { className: "puzzle-grid", ref: this.bindGrid, "aria-label": "\u4E5D\u5BAB\u683C\u62FC\u56FE" }, s.tiles.map((tile, i) => react_1.default.createElement("button", { key: i, type: "button", "aria-label": `第 ${i + 1} 格，图块 ${tile + 1}`, "aria-pressed": s.selected === i, disabled: complete, className: `puzzle-tile${s.selected === i ? ' selected' : ''}`, style: { backgroundImage: "url('./images/puzzle-board.webp')", backgroundPosition: `${(tile % 3) * 50}% ${Math.floor(tile / 3) * 50}%` }, "data-tile-index": i, onClick: () => { if (!this.suppressClick)
                                this.swap(i); } })))),
                    react_1.default.createElement("div", { className: "lab-copy" },
                        react_1.default.createElement("p", { className: "lab-kicker" }, "EXERCISE 01 / \u7EB9\u6837\u91CD\u7EC4"),
                        react_1.default.createElement("h3", null,
                            "\u8BA9\u6563\u843D\u7684\u7EB9\u6837",
                            react_1.default.createElement("br", null),
                            "\u91CD\u65B0\u5B8C\u6574"),
                        react_1.default.createElement("p", null, "\u62D6\u52A8\u788E\u7247\u5230\u53E6\u4E00\u683C\uFF0C\u6216\u4F9D\u6B21\u70B9\u51FB\u4E24\u5757\u4EA4\u6362\u4F4D\u7F6E\u3002\u89C2\u5BDF\u82B1\u74E3\u3001\u5F27\u7EBF\u548C\u8FB9\u7F18\uFF0C\u62FC\u51FA\u5B8C\u6574\u7684\u9EC4\u5730\u82B1\u53F6\u7EB9\u7897\u3002"),
                        react_1.default.createElement("div", { className: "lab-reference" },
                            react_1.default.createElement("img", { src: "./images/puzzle-board.webp", alt: "\u5B8C\u6574\u62FC\u56FE\u53C2\u8003" }),
                            react_1.default.createElement("span", null,
                                "\u53C2\u8003\u539F\u56FE",
                                react_1.default.createElement("br", null),
                                react_1.default.createElement("small", null, "\u9EC4\u5730\u82B1\u53F6\u7EB9\u7897"))),
                        react_1.default.createElement("div", { className: "lab-meter" },
                            react_1.default.createElement("span", null, "\u4EA4\u6362\u6B21\u6570"),
                            react_1.default.createElement("strong", null, s.moves)),
                        react_1.default.createElement("p", { className: `lab-message${complete ? ' success' : ''}`, role: "status" }, complete ? '拼合完成 · 已复原完整图像' : s.selected !== null ? '已选中，点击另一块交换。' : '点击任意两块交换位置。'),
                        react_1.default.createElement("button", { className: "lab-action", type: "button", onClick: this.resetPuzzle },
                            "\u91CD\u65B0\u6253\u4E71 ",
                            react_1.default.createElement("span", null, "\u21BB")),
                        react_1.default.createElement("small", { className: "lab-note" }, "\u56FE\u50CF\u62FC\u5408\u7EC3\u4E60\uFF0C\u4E0D\u6D89\u53CA\u771F\u5B9E\u6587\u7269\u4FEE\u590D\u3002"))) : react_1.default.createElement("div", { className: "lab-panel", key: "quiz" },
                    react_1.default.createElement("div", { className: "lab-workspace quiz-visual" },
                        react_1.default.createElement("img", { src: `./images/${entry.original}`, alt: "\u89C2\u5BDF\u5F85\u8BC6\u522B\u7684\u5668\u7269\u7EB9\u6837" }),
                        react_1.default.createElement("span", { className: "lab-visual-label" },
                            "\u89C2\u5BDF\u6807\u672C / ",
                            String(s.q + 1).padStart(2, '0'))),
                    react_1.default.createElement("div", { className: "lab-copy" },
                        react_1.default.createElement("p", { className: "lab-kicker" }, "EXERCISE 02 / \u56FE\u50CF\u8BC6\u8BFB"),
                        react_1.default.createElement("h3", null, s.finished ? '纹样观察完成' : '你能辨认出\n这类纹样吗？'),
                        s.finished ? react_1.default.createElement("div", { className: "quiz-body" },
                            react_1.default.createElement("p", null, "\u4F60\u5B8C\u6210\u4E86\u4E94\u4EF6\u5668\u7269\u7684\u89C2\u5BDF\u3002"),
                            react_1.default.createElement("div", { className: "quiz-result" },
                                s.score,
                                react_1.default.createElement("small", null,
                                    " / ",
                                    questions.length)),
                            react_1.default.createElement("button", { className: "lab-action", onClick: () => this.setState({ q: 0, answer: null, score: 0, finished: false }) }, "\u518D\u89C2\u5BDF\u4E00\u6B21 \u21BB")) : react_1.default.createElement("div", { className: "quiz-body" },
                            react_1.default.createElement("div", { className: "quiz-progress", "aria-label": `第${s.q + 1}题，共5题` }, questions.map((_, i) => react_1.default.createElement("span", { key: i, className: i <= s.q ? 'on' : '' }))),
                            react_1.default.createElement("p", null,
                                "\u7B2C ",
                                s.q + 1,
                                " / ",
                                questions.length,
                                " \u9898 \u00B7 \u89C2\u5BDF\u5668\u7269\u4E0A\u7684\u4E3B\u8981\u56FE\u6848\u3002"),
                            react_1.default.createElement("div", { className: "quiz-options" }, question.options.map(option => react_1.default.createElement("button", { key: option, type: "button", disabled: s.answer !== null, className: s.answer !== null ? (option === question.answer ? 'correct' : option === s.answer ? 'incorrect' : '') : '', onClick: () => this.choose(option) }, option))),
                            react_1.default.createElement("p", { role: "status", className: "lab-message" }, s.answer === null ? '请选择最符合画面的一项。' : `${s.answer === question.answer ? '识别正确。' : '再观察一下。'}${entry.reading}`),
                            react_1.default.createElement("button", { className: "lab-action", type: "button", disabled: s.answer === null, onClick: this.next },
                                s.q === questions.length - 1 ? '查看结果' : '下一件器物',
                                " ",
                                react_1.default.createElement("span", null, "\u2192"))),
                        react_1.default.createElement("small", { className: "lab-note" }, "\u7EB9\u6837\u7C7B\u522B\u6839\u636E\u9879\u76EE\u53C2\u8003\u56FE\u50CF\u7684\u53EF\u89C1\u7279\u5F81\u6574\u7406\u3002")))));
    }
}
exports.default = InteractionLab;

});
