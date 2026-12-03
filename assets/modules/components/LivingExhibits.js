window.__register("/src/components/LivingExhibits.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MotifLife = exports.KilnLab = exports.ArchiveDesk = exports.VoyageScroll = void 0;
const react_1 = __importDefault(require("react"));
const ExhibitTools_jsx_1 = require("./ExhibitTools.jsx");
const scenes = [['窑火', '长沙铜官窑', '泥土与釉色成为远行的器物。', 'artifact-01.webp'], ['出海', '华南港口', '货物经水运与港口转运。', 'hero-1.webp'], ['季风', '南海', '船只依靠季节风向安排航行。', 'hero-3.webp'], ['重见', '勿里洞', '1998 年，沉船遗址被发现。', 'shipwreck.webp']];
class VoyageScroll extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { active: 0, progress: 0 };
        this.select = i => { const el = this.rail; el.scrollTo({ left: (el.scrollWidth - el.clientWidth) * i / 3, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
        this.drag = e => { if (e.pointerType !== 'mouse' || e.button !== 0)
            return; this.dragStart = { x: e.clientX, left: this.rail.scrollLeft }; this.rail.setPointerCapture(e.pointerId); this.rail.classList.add('dragging'); };
        this.move = e => { if (this.dragStart)
            this.rail.scrollLeft = this.dragStart.left + this.dragStart.x - e.clientX; };
        this.stop = () => { this.dragStart = null; this.rail?.classList.remove('dragging'); };
    }
    render() { const { active, progress } = this.state; return react_1.default.createElement("section", { className: "living-tool voyage-scroll editorial-tool" },
        react_1.default.createElement(ExhibitTools_jsx_1.ToolHeading, { number: "VISUAL JOURNEY / 01", title: "\u4E00\u5668\u8FDC\u884C", subtitle: "\u62D6\u52A8\u957F\u5377\uFF0C\u8BA9\u4E00\u4EF6\u74F7\u5668\u7684\u65C5\u7A0B\u5F90\u5F90\u5C55\u5F00\u3002" }),
        react_1.default.createElement("div", { className: "scroll-rail scroll-panorama", ref: el => { this.rail = el; if (el) {
                el.onpointerdown = this.drag;
                el.onpointermove = this.move;
                el.onpointerup = el.onpointercancel = el.onlostpointercapture = this.stop;
            } }, onScroll: e => { const el = e.currentTarget, p = el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth); this.setState({ progress: p, active: Math.round(p * 3) }); } },
            react_1.default.createElement("div", { className: "panorama-inner" },
                react_1.default.createElement("svg", { className: "panorama-route", viewBox: "0 0 1200 130", preserveAspectRatio: "none", "aria-hidden": "true" },
                    react_1.default.createElement("path", { d: "M0 75C110 75 180 25 300 70S500 120 600 65S800 10 900 65S1100 120 1200 45", fill: "none", stroke: "#b6a487", strokeWidth: "1.5", strokeDasharray: "4 6" })),
                scenes.map(([tag, title, desc, pic], i) => react_1.default.createElement("article", { className: 'panorama-scene scene-' + i, key: tag },
                    react_1.default.createElement("span", { className: "panorama-number" },
                        "0",
                        i + 1,
                        " ",
                        react_1.default.createElement("small", null, "/ 04")),
                    react_1.default.createElement("div", { className: "panorama-art" },
                        react_1.default.createElement("img", { src: './images/' + pic, alt: title + '主题示意', draggable: "false" })),
                    react_1.default.createElement("div", { className: "panorama-caption" },
                        react_1.default.createElement("span", null, tag),
                        react_1.default.createElement("h4", null, title),
                        react_1.default.createElement("p", null, desc)))))),
        react_1.default.createElement("div", { className: "scroll-route" },
            react_1.default.createElement("span", { style: { width: `${progress * 100}%` } }),
            scenes.map(([tag], i) => react_1.default.createElement("button", { key: tag, onClick: () => this.select(i), "aria-pressed": i === active },
                react_1.default.createElement("i", null),
                tag))),
        react_1.default.createElement("p", { className: "tool-note" }, "\u5386\u53F2\u4E3B\u9898\u957F\u5377 \u00B7 \u573A\u666F\u4E3A\u793A\u610F\uFF0C\u975E\u9ED1\u77F3\u53F7\u7CBE\u786E\u822A\u8FF9\u3002")); }
}
exports.VoyageScroll = VoyageScroll;
const files = [['遗址影像', '1998 · 发现', 'shipwreck.webp', '沉船遗址是船体、货物与贸易关系的共同证据。'], ['器物记录', '唐代 · 瓷器', 'artifact-01.webp', '观察器形、装饰与釉色，记录可见信息。'], ['贸易线索', '海洋 · 网络', 'hero-2.webp', '港口、季风和货物共同构成跨区域交流。']];
class ArchiveDesk extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { active: 0 };
    }
    render() { const { active } = this.state; return react_1.default.createElement("section", { className: "living-tool editorial-tool" },
        react_1.default.createElement(ExhibitTools_jsx_1.ToolHeading, { number: "RESEARCH DESK / 02", title: "\u7FFB\u9605\u8003\u53E4\u7814\u7A76\u684C", subtitle: "\u4ECE\u4E09\u4EFD\u6863\u6848\u4E2D\uFF0C\u5BFB\u627E\u5668\u7269\u80CC\u540E\u7684\u5386\u53F2\u7EBF\u7D22\u3002" }),
        react_1.default.createElement("div", { className: "research-desk editorial-desk" },
            react_1.default.createElement("div", { className: "desk-index" }, files.map(([title, tag, pic], i) => react_1.default.createElement("button", { key: title, className: 'desk-file ' + (active === i ? 'selected' : ''), "aria-pressed": active === i, onClick: () => this.setState({ active: i }) },
                react_1.default.createElement("span", null,
                    "0",
                    i + 1),
                react_1.default.createElement("img", { src: './images/' + pic, alt: "" }),
                react_1.default.createElement("strong", null, title)))),
            react_1.default.createElement("div", { className: "desk-open", key: active },
                react_1.default.createElement("div", { className: "desk-photo" },
                    react_1.default.createElement("img", { src: './images/' + files[active][2], alt: files[active][0] }),
                    react_1.default.createElement("span", null,
                        "FIG. 0",
                        active + 1,
                        " / 03")),
                react_1.default.createElement("div", { className: "desk-note" },
                    react_1.default.createElement("small", null, files[active][1]),
                    react_1.default.createElement("h4", null, files[active][0]),
                    react_1.default.createElement("p", null, files[active][3]),
                    react_1.default.createElement("button", { className: "quiet-button", onClick: () => this.setState({ active: (active + 1) % 3 }) }, "\u4E0B\u4E00\u4EFD\u6863\u6848 \u2197")))),
        react_1.default.createElement("p", { className: "tool-note" }, "\u8BFE\u7A0B\u7814\u7A76\u6863\u6848\u5361 \u00B7 \u56FE\u50CF\u4E3A\u9879\u76EE\u53C2\u8003\u7D20\u6750\u3002")); }
}
exports.ArchiveDesk = ArchiveDesk;
const shapes = [['执壶', 'M104 22Q140 16 176 22L166 69Q166 84 192 100Q225 123 211 166Q199 191 140 192Q81 191 69 166Q55 123 88 100Q114 84 114 69Z'], ['瓷碗', 'M36 91Q140 73 244 91Q226 158 161 174V188H119V174Q54 158 36 91Z'], ['瓶', 'M118 20H162L158 63Q158 78 185 102Q208 132 195 172Q190 190 140 192Q90 190 85 172Q72 132 95 102Q122 78 122 63Z']];
const glazes = [['青釉', '#a8b69d'], ['琥珀', '#c6a16c'], ['陶土', '#b68168'], ['米白', '#ded7c5']];
const steps = ['塑形', '绘饰', '施釉', '烧成'];
const explanations = ['改变器腹宽度，观察器型比例。', '在坯体上添加花叶纹饰。', '选择釉色，观察釉层覆盖后的视觉变化。', '模拟窑火后的成品效果，实际烧成受温度与气氛影响。'];
class KilnLab extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { shape: 0, stage: 0, glaze: 0, width: 100, spin: false };
        this.drag = e => { if (e.button !== 0)
            return; this.start = { x: e.clientX, w: this.state.width }; e.currentTarget.setPointerCapture(e.pointerId); };
        this.move = e => { if (this.start)
            this.setState({ width: Math.round(Math.max(75, Math.min(115, this.start.w + (e.clientX - this.start.x) * .25))) }); };
    }
    render() { const { shape, stage, glaze, width, spin } = this.state; const color = stage < 2 ? '#bda086' : glazes[glaze][1]; return react_1.default.createElement("section", { className: "living-tool kiln-lab editorial-tool" },
        react_1.default.createElement(ExhibitTools_jsx_1.ToolHeading, { number: "MAKING STUDIO / 03", title: "\u4E00\u5668\u4E4B\u751F", subtitle: "\u4ECE\u6CE5\u571F\u5230\u91C9\u5F69\uFF0C\u6CBF\u56DB\u9053\u5DE5\u5E8F\u5B8C\u6210\u5668\u7269\u3002" }),
        react_1.default.createElement("div", { className: "kiln-steps" }, steps.map((s, i) => react_1.default.createElement("button", { key: s, "aria-pressed": stage === i, onClick: () => this.setState({ stage: i, spin: false }) },
            react_1.default.createElement("small", null,
                "0",
                i + 1),
            react_1.default.createElement("span", null, s)))),
        react_1.default.createElement("div", { className: "kiln-lab-grid" },
            react_1.default.createElement("div", { className: 'kiln-stage step-' + stage },
                react_1.default.createElement("div", { className: "kiln-stage-label" },
                    react_1.default.createElement("span", null,
                        "0",
                        stage + 1,
                        " / 04"),
                    react_1.default.createElement("span", null,
                        shapes[shape][0],
                        " \u00B7 ",
                        stage < 2 ? '坯体' : glazes[glaze][0])),
                react_1.default.createElement("svg", { viewBox: "0 0 280 240", role: "img", "aria-label": shapes[shape][0] + '工艺示意', ref: el => { if (el) {
                        el.onpointerdown = stage === 0 ? this.drag : null;
                        el.onpointermove = this.move;
                        el.onpointerup = el.onpointercancel = el.onlostpointercapture = () => this.start = null;
                    } } },
                    react_1.default.createElement("defs", null,
                        react_1.default.createElement("linearGradient", { id: "kiln-glaze", x1: "0", x2: "1", y1: "0", y2: "0" },
                            react_1.default.createElement("stop", { stopColor: "#6f5e4a" }),
                            react_1.default.createElement("stop", { offset: ".13", stopColor: color }),
                            react_1.default.createElement("stop", { offset: ".32", stopColor: stage < 2 ? '#ddc2a8' : '#f4ead5' }),
                            react_1.default.createElement("stop", { offset: ".62", stopColor: color }),
                            react_1.default.createElement("stop", { offset: ".86", stopColor: color }),
                            react_1.default.createElement("stop", { offset: "1", stopColor: "#82705a" })),
                        react_1.default.createElement("radialGradient", { id: "kiln-rim" },
                            react_1.default.createElement("stop", { stopColor: "#655849" }),
                            react_1.default.createElement("stop", { offset: "1", stopColor: color })),
                        react_1.default.createElement("clipPath", { id: "kiln-body" },
                            react_1.default.createElement("path", { d: shapes[shape][1] })),
                        react_1.default.createElement("filter", { id: "kiln-grain" },
                            react_1.default.createElement("feTurbulence", { type: "fractalNoise", baseFrequency: ".8", numOctaves: "3", stitchTiles: "stitch" }))),
                    react_1.default.createElement("g", { opacity: ".45", fill: "none", stroke: "#b5a98f", strokeWidth: ".6" },
                        react_1.default.createElement("ellipse", { cx: "140", cy: "207", rx: "110", ry: "15" }),
                        react_1.default.createElement("ellipse", { cx: "140", cy: "207", rx: "91", ry: "11" }),
                        react_1.default.createElement("path", { d: "M140 8V218", strokeDasharray: "2 6" })),
                    react_1.default.createElement("ellipse", { cx: "140", cy: "207", rx: "75", ry: "8", fill: "#8a7a62", opacity: ".16" }),
                    react_1.default.createElement("g", { className: spin ? 'pot-spinning' : '' },
                        react_1.default.createElement("g", { className: "pot-proportion", transform: `translate(140 0) scale(${width / 100} 1) translate(-140 0)` },
                            shape === 0 && react_1.default.createElement("g", null,
                                react_1.default.createElement("path", { d: "M192 103Q250 73 247 133Q246 153 210 164", stroke: color, strokeWidth: "12", fill: "none" }),
                                react_1.default.createElement("path", { d: "M81 119L40 77L51 68L110 103Z", fill: "url(#kiln-glaze)" })),
                            react_1.default.createElement("path", { d: shapes[shape][1], fill: "url(#kiln-glaze)", stroke: "#8e775c", strokeWidth: ".7" }),
                            react_1.default.createElement("g", { clipPath: "url(#kiln-body)" },
                                react_1.default.createElement("rect", { width: "280", height: "220", filter: "url(#kiln-grain)", opacity: ".075", style: { mixBlendMode: 'multiply' } }),
                                stage >= 1 && react_1.default.createElement("g", { key: 'paint-' + shape, className: "pot-paint", fill: "none", stroke: "#79563b", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" },
                                    react_1.default.createElement("path", { pathLength: "1", d: "M66 159Q98 155 140 172Q182 155 214 159M140 172Q137 137 140 104M140 151Q102 142 102 117Q128 118 140 151M140 139Q177 131 178 109Q152 111 140 139M140 106Q116 83 140 78Q164 83 140 106M140 106Q112 111 110 91Q126 90 140 106M140 106Q168 111 170 91Q154 90 140 106" })),
                                stage >= 2 && react_1.default.createElement("g", { key: 'glaze-' + glaze + '-' + stage, className: "glaze-sweep" },
                                    react_1.default.createElement("path", { d: "M90 26Q78 105 91 180", stroke: "#fff8e8", strokeWidth: "12", opacity: ".3", fill: "none", strokeLinecap: "round" }),
                                    react_1.default.createElement("path", { d: "M195 36Q205 110 194 172", stroke: "#fff8e8", strokeWidth: "3", opacity: ".24", fill: "none" }))),
                            react_1.default.createElement("ellipse", { cx: "140", cy: shape === 1 ? 91 : 22, rx: shape === 1 ? 104 : shape === 0 ? 36 : 22, ry: shape === 1 ? 12 : 5, fill: "url(#kiln-rim)", stroke: "#8e775c", strokeWidth: ".7" })))),
                react_1.default.createElement("div", { className: "kiln-stage-footer" },
                    react_1.default.createElement("span", null, stage === 0 ? '← 拖动器身改变宽度 →' : stage === 1 ? '纹样沿笔迹逐渐显现' : stage === 2 ? '釉色覆盖 · 光泽浮现' : '成品示意 · 窑火色温'),
                    react_1.default.createElement("button", { className: "quiet-button", onClick: () => this.setState({ spin: !spin }) },
                        spin ? '停止' : '旋转',
                        " \u21BB"))),
            react_1.default.createElement("div", { className: "kiln-controls" },
                react_1.default.createElement("span", { className: "kiln-step-number" },
                    "0",
                    stage + 1),
                react_1.default.createElement("h4", null, steps[stage]),
                react_1.default.createElement("p", { className: "kiln-explain", key: stage }, explanations[stage]),
                stage === 0 ? react_1.default.createElement("div", { className: "kiln-stage-controls" },
                    react_1.default.createElement("span", { className: "control-label" }, "\u5668\u578B"),
                    react_1.default.createElement("div", { className: "living-tabs" }, shapes.map(([n], i) => react_1.default.createElement("button", { key: n, "aria-pressed": shape === i, onClick: () => this.setState({ shape: i }) }, n))),
                    react_1.default.createElement("label", { className: "control-label" },
                        "\u5668\u8179\u6BD4\u4F8B \u00B7 ",
                        width,
                        "%",
                        react_1.default.createElement("input", { type: "range", min: "75", max: "115", value: width, onChange: e => this.setState({ width: +e.target.value }) }))) : stage === 1 ? react_1.default.createElement("p", { className: "kiln-material-note" }, "\u82B1\u53F6\u7EB9 \u00B7 \u7EBF\u6761\u518D\u521B\u4F5C\u793A\u610F") : stage === 2 ? react_1.default.createElement("div", { className: "kiln-stage-controls" },
                    react_1.default.createElement("span", { className: "control-label" }, "\u91C9\u8272\u7075\u611F"),
                    react_1.default.createElement("div", { className: "swatches" }, glazes.map(([n, c], i) => react_1.default.createElement("button", { key: n, "aria-pressed": glaze === i, onClick: () => this.setState({ glaze: i }) },
                        react_1.default.createElement("i", { style: { background: c } }),
                        n)))) : react_1.default.createElement("p", { className: "kiln-material-note" },
                    shapes[shape][0],
                    " / ",
                    glazes[glaze][0],
                    " / \u82B1\u53F6\u7EB9"),
                react_1.default.createElement("button", { className: "lab-action", onClick: () => this.setState({ stage: (stage + 1) % 4, spin: false }) },
                    stage === 3 ? '重新塑形' : '下一道工序',
                    " \u2197"))),
        react_1.default.createElement("p", { className: "tool-note" }, "\u5668\u578B\u3001\u7EB9\u9970\u4E0E\u91C9\u8272\u4E3A\u4E8C\u7EF4\u8BBE\u8BA1\u6559\u5B66\u793A\u610F\uFF0C\u4E0D\u662F\u5B9E\u9645\u70E7\u5236\u6A21\u62DF\u3002")); }
}
exports.KilnLab = KilnLab;
class MotifLife extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { active: 0, play: 0 };
    }
    render() { const { active, play } = this.state; return react_1.default.createElement("section", { className: "living-tool" },
        react_1.default.createElement(ExhibitTools_jsx_1.ToolHeading, { number: "MOTIF IN MOTION / 04", title: "\u7EB9\u6837\u82CF\u9192", subtitle: "\u70B9\u51FB\u7EB9\u6837\uFF0C\u89C2\u5BDF\u72EC\u7ACB\u7684\u56FE\u5F62\u518D\u521B\u4F5C\u3002" }),
        react_1.default.createElement("div", { className: "motif-life-grid" },
            react_1.default.createElement("img", { src: './images/' + ['artifact-07.webp', 'artifact-12.webp', 'artifact-02.webp'][active], alt: "\u5668\u7269\u53C2\u8003\u56FE" }),
            react_1.default.createElement("div", { className: "motif-life-stage", key: active + '-' + play },
                react_1.default.createElement("svg", { viewBox: "0 0 200 180", fill: "none", stroke: "#87684a", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, active === 0 ? react_1.default.createElement("g", null,
                    Array.from({ length: 6 }, (_, i) => react_1.default.createElement("ellipse", { className: "bloom-petal", key: i, cx: "100", cy: "55", rx: "13", ry: "31", transform: `rotate(${i * 60} 100 90)`, style: { animationDelay: `${i * .09}s` } })),
                    react_1.default.createElement("circle", { cx: "100", cy: "90", r: "8" })) : active === 1 ? react_1.default.createElement("g", null,
                    react_1.default.createElement("path", { d: "M44 130Q67 111 94 95Q113 75 111 49Q119 31 132 42L147 46L134 51Q136 77 113 101L147 140L105 119L77 145Z" }),
                    react_1.default.createElement("g", { className: "bird-wing" },
                        react_1.default.createElement("path", { d: "M101 98Q54 90 30 39Q77 42 109 86Z" }),
                        react_1.default.createElement("path", { d: "M101 93Q72 73 42 50M97 88Q69 58 55 47M89 78L69 48" }))) : react_1.default.createElement("g", null, [0, 1, 2, 3].map(i => react_1.default.createElement("path", { key: i, className: "ink-draw", pathLength: "1", style: { animationDelay: `${i * .15}s` }, d: `M${45 + i * 30} 40v95m-14 -65h28m-25 45l22 -25` })))),
                react_1.default.createElement("button", { className: "quiet-button", onClick: () => this.setState({ play: play + 1 }) }, "\u91CD\u64AD\u52A8\u753B \u21BB"))),
        react_1.default.createElement("div", { className: "living-tabs" }, ['花卉 · 舒展', '禽鸟 · 振翅', '笔画 · 生长'].map((n, i) => react_1.default.createElement("button", { key: n, "aria-pressed": active === i, onClick: () => this.setState({ active: i, play: play + 1 }) }, n))),
        react_1.default.createElement("p", { className: "tool-note" }, "\u72EC\u7ACB\u52A8\u753B\u4E3A\u7EB9\u6837\u7075\u611F\u518D\u521B\u4F5C\uFF0C\u7B14\u753B\u4E3A\u62BD\u8C61\u7EBF\u6761\uFF0C\u4E0D\u662F\u5668\u7269\u94ED\u6587\u91CA\u8BFB\u3002")); }
}
exports.MotifLife = MotifLife;

});
