window.__register("/src/components/ExhibitTools.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinishReading = exports.Passport = exports.PatternStudio = exports.Observation = exports.ArchiveGallery = exports.VoyageMap = void 0;
exports.ToolHeading = ToolHeading;
const react_1 = __importDefault(require("react"));
const HoverLens_jsx_1 = __importDefault(require("./HoverLens.jsx"));
const patterns_js_1 = require("../data/patterns.js");
const progress_js_1 = require("../data/progress.js");
const vectorPaths_js_1 = require("../data/vectorPaths.js");
const palettes_js_1 = require("../data/palettes.js");
function ToolHeading({ number, title, subtitle }) { return react_1.default.createElement("div", { className: "tool-heading" },
    react_1.default.createElement("p", { className: "detail-kicker" }, number),
    react_1.default.createElement("h3", null, title),
    react_1.default.createElement("p", null, subtitle)); }
const ports = [{ name: '长沙铜官窑', en: 'CHANGSHA', x: 570, y: 66, desc: '陶瓷生产地。大量日用碗、壶及其他器形经水运进入贸易网络。', pic: 'artifact-01.webp' }, { name: '广州', en: 'GUANGZHOU', x: 578, y: 113, desc: '唐代海上贸易的重要港口。此处用于示意华南出海通道，不代表已证实的黑石号启航港。', pic: 'hero-1.webp' }, { name: '南海', en: 'SOUTH CHINA SEA', x: 556, y: 183, desc: '季风、海流与远洋船舶共同构成跨海贸易的条件。', pic: 'hero-2.webp' }, { name: '勿里洞', en: 'BELITUNG', x: 531, y: 272, desc: '1998年发现黑石号沉船的海域。航线在此中断；沉船原定目的地尚不能确定。', pic: 'shipwreck.webp' }];
class VoyageMap extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { active: 0, seen: [0] };
    }
    render() {
        const { active, seen } = this.state;
        const setActive = active => this.setState({ active }), setSeen = seen => this.setState({ seen });
        const p = ports[active];
        function select(i) { setActive(i); const next = [...new Set([...seen, i])]; setSeen(next); if (next.length === ports.length)
            (0, progress_js_1.award)('voyage'); }
        return react_1.default.createElement("section", { className: "exhibit-tool voyage-tool", "aria-label": "\u6D77\u8DEF\u4E92\u52A8\u793A\u610F" },
            react_1.default.createElement(ToolHeading, { number: "INTERACTIVE MAP / 01", title: "\u6CBF\u7740\u5668\u7269\u7684\u822A\u8FF9", subtitle: "\u70B9\u51FB\u8282\u70B9\uFF0C\u6CBF\u793A\u610F\u822A\u8DEF\u63A2\u7D22\u751F\u4EA7\u3001\u51FA\u6D77\u4E0E\u6C89\u8239\u53D1\u73B0\u3002" }),
            react_1.default.createElement("div", { className: "map-canvas" },
                react_1.default.createElement("svg", { viewBox: "0 0 660 330", role: "img", "aria-label": "\u4E2D\u56FD\u5357\u90E8\u5230\u5370\u5EA6\u5C3C\u897F\u4E9A\u52FF\u91CC\u6D1E\u7684\u793A\u610F\u822A\u8DEF\uFF0C\u975E\u7CBE\u786E\u5386\u53F2\u8DEF\u7EBF" },
                    react_1.default.createElement("defs", null,
                        react_1.default.createElement("pattern", { id: "sea-grid", width: "44", height: "44", patternUnits: "userSpaceOnUse" },
                            react_1.default.createElement("path", { d: "M44 0H0V44", fill: "none", stroke: "#bcb2a0", strokeWidth: ".6" }))),
                    react_1.default.createElement("rect", { width: "660", height: "330", fill: "#e9e7df" }),
                    react_1.default.createElement("rect", { width: "660", height: "330", fill: "url(#sea-grid)" }),
                    react_1.default.createElement("g", { fill: "#d2cebd", stroke: "#a69b87", strokeWidth: "1.1" },
                        react_1.default.createElement("path", { d: "M0 0H660V51L627 65 614 85 594 92 585 113 562 119 552 139 522 155 510 173 514 195 500 218 494 237 477 211 469 181 447 164 433 147 415 127 394 129 386 152 369 154 356 134 343 122 321 115 278 106 240 100 213 83 177 92 142 79 99 66 54 72 0 49Z" }),
                        react_1.default.createElement("path", { d: "M475 230L488 234 514 268 520 289 497 277 484 253Z M524 294L576 297 607 307 568 312 534 308Z M552 216L585 205 603 224 589 248 566 258 553 245Z M610 138L618 158 611 174 603 158Z" })),
                    react_1.default.createElement("g", { fontSize: "13", fill: "#8c8273", letterSpacing: "3" },
                        react_1.default.createElement("text", { x: "112", y: "50" }, "\u6B27\u4E9A\u5927\u9646"),
                        react_1.default.createElement("text", { x: "250", y: "205" }, "\u5370\u5EA6\u6D0B"),
                        react_1.default.createElement("text", { x: "579", y: "202" }, "\u5357\u6D77")),
                    react_1.default.createElement("path", { d: "M570 66Q568 87 578 113Q599 151 556 183Q533 220 531 272", stroke: "#938568", strokeWidth: "1.5", strokeDasharray: "5 6", fill: "none" }),
                    react_1.default.createElement("path", { d: "M570 66Q568 87 578 113Q599 151 556 183Q533 220 531 272", pathLength: "100", stroke: "#896746", strokeWidth: "2.5", strokeDasharray: `${[1, 25, 55, 100][active]} 100`, fill: "none", className: "map-route" }),
                    ports.map((n, i) => react_1.default.createElement("g", { key: n.name },
                        react_1.default.createElement("circle", { cx: n.x, cy: n.y, r: active === i ? 11 : 5, fill: "#f8f4e9", stroke: "#896746", strokeWidth: active === i ? 2 : 1 }),
                        react_1.default.createElement("circle", { cx: n.x, cy: n.y, r: "3", fill: "#896746" }),
                        react_1.default.createElement("text", { x: n.x - 17, y: n.y - 10, textAnchor: "end", fontSize: "15", fill: "#57483a" }, n.name)))),
                ports.map((n, i) => react_1.default.createElement("button", { className: `map-point ${active === i ? 'selected' : ''}`, key: n.name, "aria-label": n.name, "aria-pressed": active === i, style: { left: `${n.x / 660 * 100}%`, top: `${n.y / 330 * 100}%` }, onClick: () => select(i) }))),
            react_1.default.createElement("div", { className: "port-tabs", "aria-label": "\u822A\u8DEF\u8282\u70B9" }, ports.map((n, i) => react_1.default.createElement("button", { key: n.name, "aria-pressed": active === i, onClick: () => select(i) },
                react_1.default.createElement("small", null,
                    "0",
                    i + 1),
                n.name))),
            react_1.default.createElement("div", { className: "tool-row port-info", key: active },
                react_1.default.createElement("img", { src: `./images/${p.pic}`, alt: `${p.name}主题素材`, loading: "lazy" }),
                react_1.default.createElement("div", null,
                    react_1.default.createElement("p", { className: "detail-kicker" },
                        p.en,
                        " \u00B7 ",
                        seen.length,
                        "/4 \u5DF2\u63A2\u7D22"),
                    react_1.default.createElement("h4", null, p.name),
                    react_1.default.createElement("p", null, p.desc),
                    react_1.default.createElement("label", null,
                        "\u822A\u884C\u8FDB\u5EA6 ",
                        react_1.default.createElement("input", { type: "range", min: "0", max: "3", value: active, onChange: e => select(+e.target.value) })))),
            react_1.default.createElement("p", { className: "tool-note" }, "\u793A\u610F\u5730\u56FE \u00B7 \u822A\u8DEF\u4E3A\u6559\u5B66\u63A8\u6D4B\uFF0C\u975E\u5386\u53F2\u822A\u8FF9\u590D\u539F\uFF1B\u672A\u7ED8\u5236\u5C1A\u65E0\u786E\u8BC1\u7684\u540E\u7EED\u822A\u7A0B\u3002"));
    }
}
exports.VoyageMap = VoyageMap;
class ArchiveGallery extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { filter: '全部', favorites: (0, progress_js_1.load)('favorites', []) };
        this.sync = () => this.setState({ favorites: (0, progress_js_1.load)('favorites', []) });
    }
    componentDidMount() { window.addEventListener('museum-progress', this.sync); }
    componentWillUnmount() { window.removeEventListener('museum-progress', this.sync); }
    render() { const { onOpenPattern, onNavigate } = this.props, { filter, favorites } = this.state; const setFilter = filter => this.setState({ filter }), setFavorites = favorites => this.setState({ favorites }); const categories = ['全部', ...new Set(patterns_js_1.entries.map(e => e.kind)), '我的收藏']; const visible = patterns_js_1.entries.map((entry, index) => ({ entry, index })).filter(({ entry, index }) => filter === '全部' || (filter === '我的收藏' ? favorites.includes(index) : entry.kind === filter)); return react_1.default.createElement("div", { className: "gallery-enhanced" },
        react_1.default.createElement("div", { className: "archive-filter", role: "group", "aria-label": "\u7EB9\u6837\u5206\u7C7B" }, categories.map(c => react_1.default.createElement("button", { key: c, type: "button", "aria-pressed": c === filter, onClick: () => setFilter(c) }, c))),
        react_1.default.createElement("p", { className: "tool-note", role: "status" },
            visible.length,
            " \u4EF6\u5668\u7269 \u00B7 ",
            favorites.length,
            " \u4EF6\u5DF2\u6536\u85CF"),
        react_1.default.createElement("div", { className: "detail-pattern-grid", key: filter }, visible.map(({ entry, index }) => react_1.default.createElement("article", { className: "detail-pattern-card", key: entry.title },
            react_1.default.createElement("div", { className: "gallery-image-wrap" },
                react_1.default.createElement("button", { className: "detail-pattern-image", onClick: () => onOpenPattern(index), "aria-label": `打开${entry.title}详情` },
                    react_1.default.createElement("img", { src: `./images/${entry.original}`, alt: entry.title, loading: "lazy" }),
                    react_1.default.createElement(HoverLens_jsx_1.default, { image: entry.original }),
                    entry.original === 'artifact-09.webp' && react_1.default.createElement("span", { className: "wake-overlay", "aria-hidden": "true" },
                        react_1.default.createElement("img", { src: "./images/stage-vector.webp", alt: "" })),
                    react_1.default.createElement("span", { className: "gallery-observe-label" }, "\u89C2\u5BDF\u7EC6\u8282 \u2197")),
                react_1.default.createElement("button", { type: "button", className: "favorite-icon", "aria-label": `${favorites.includes(index) ? '取消收藏' : '收藏'}${entry.title}`, "aria-pressed": favorites.includes(index), onClick: () => { setFavorites((0, progress_js_1.toggleFavorite)(index)); (0, progress_js_1.award)('observe'); } }, favorites.includes(index) ? '★' : '☆')),
            react_1.default.createElement("div", { className: "detail-pattern-copy" },
                react_1.default.createElement("p", { className: "detail-kicker" },
                    entry.kind,
                    " \u00B7 \u94DC\u5B98\u7A91\u4E3B\u9898"),
                react_1.default.createElement("h3", null, entry.title),
                react_1.default.createElement("p", null, entry.desc),
                react_1.default.createElement("button", { className: "text-link", onClick: () => onOpenPattern(index) },
                    "\u8FDB\u5165\u7EB9\u9970\u6863\u6848 ",
                    react_1.default.createElement("span", null, "\u2197")),
                entry.original === 'artifact-09.webp' && react_1.default.createElement("button", { className: "text-link wake-link", onClick: () => onNavigate('restoration') },
                    "\u7EB9\u6837\u82CF\u9192 \u00B7 \u89C2\u5BDF\u63D0\u53D6 ",
                    react_1.default.createElement("span", null, "\u2197")))))),
        !visible.length && react_1.default.createElement("p", { className: "tool-empty" }, "\u8FD8\u6CA1\u6709\u6536\u85CF\u3002\u5728\u56FE\u9274\u4E2D\u70B9\u51FB\u661F\u5F62\u6309\u94AE\uFF0C\u5373\u53EF\u5728\u6B64\u67E5\u770B\u3002")); }
}
exports.ArchiveGallery = ArchiveGallery;
class Observation extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { zoom: 1, pos: [50, 50], saved: (0, progress_js_1.load)('favorites', []).includes(this.props.index) };
    }
    render() { const { entry, index } = this.props, { zoom, pos, saved } = this.state; const setZoom = zoom => this.setState({ zoom }), setPos = pos => this.setState({ pos }), setSaved = saved => this.setState({ saved }); const palette = palettes_js_1.palettes[entry.original] || ['#b39b70', '#897459', '#695344', '#ddd1b6']; function move(e) { if (zoom === 1)
        return; const b = e.currentTarget.getBoundingClientRect(); setPos([Math.min(100, Math.max(0, (e.clientX - b.left) / b.width * 100)), Math.min(100, Math.max(0, (e.clientY - b.top) / b.height * 100))]); } return react_1.default.createElement("div", { className: "observation" },
        react_1.default.createElement("div", { className: "observation-controls" },
            react_1.default.createElement("strong", null, "\u5C40\u90E8\u89C2\u5BDF"),
            react_1.default.createElement("div", { className: "observation-zoom" }, [1, 2, 3].map(v => react_1.default.createElement("button", { key: v, "aria-pressed": zoom === v, onClick: () => { setZoom(v); setPos([50, 50]); if (v > 1)
                    (0, progress_js_1.award)('observe'); } },
                v,
                "\u00D7"))),
            react_1.default.createElement("button", { className: "favor-button", "aria-pressed": saved, onClick: () => { setSaved((0, progress_js_1.toggleFavorite)(index).includes(index)); (0, progress_js_1.award)('observe'); } }, saved ? '★ 已收藏' : '☆ 收藏')),
        react_1.default.createElement("div", { className: "observation-view", onMouseMove: move, onClick: move, onTouchStart: e => { if (e.touches[0])
                move({ currentTarget: e.currentTarget, clientX: e.touches[0].clientX, clientY: e.touches[0].clientY }); }, style: { cursor: zoom > 1 ? 'crosshair' : 'default' } },
            react_1.default.createElement("img", { src: `./images/${entry.original}`, alt: `${entry.title}局部图像`, style: { transform: `scale(${zoom})`, transformOrigin: `${pos[0]}% ${pos[1]}%` } })),
        react_1.default.createElement("p", { className: "tool-note" }, "\u9009\u62E9\u653E\u5927\u500D\u7387\u540E\uFF0C\u79FB\u52A8\u9F20\u6807\u6216\u70B9\u51FB\u5668\u7269\u533A\u57DF\u3002\u539F\u56FE\u6570\u5B57\u653E\u5927\u5E76\u975E\u663E\u5FAE\u62CD\u6444\u3002"),
        react_1.default.createElement("div", { className: "observation-color" },
            react_1.default.createElement("span", null, "\u56FE\u50CF\u63D0\u53D6\u8272\u5361 \u00B7 \u975E\u5B9E\u6D4B\u91C9\u8272"),
            palette.map(c => react_1.default.createElement("i", { key: c, title: c, style: { background: c } })))); }
}
exports.Observation = Observation;
const hues = [['铁褐', '#73523c'], ['砂金', '#a2875c'], ['青灰', '#707b73'], ['深墨', '#39372f']];
const motifs = ['花叶轮廓', '团花单元', '弧线边饰'];
function motifMarkup(motif, color) { if (motif === 0)
    return `<g transform="translate(1 1) scale(.136)" fill="${color}">${vectorPaths_js_1.vectorPaths.map(d => `<path d="${d}" fill-rule="evenodd"/>`).join('')}</g>`; if (motif === 1)
    return `<g fill="none" stroke="${color}" stroke-width="1.3">${Array.from({ length: 6 }, (_, i) => `<ellipse cx="32" cy="18" rx="6" ry="12" transform="rotate(${i * 60} 32 32)"/>`).join('')}<circle cx="32" cy="32" r="4"/></g>`; return `<g stroke="${color}" stroke-width="1.2" fill="none"><path d="M0 32Q16 2 32 32T64 32M0 40Q16 10 32 40T64 40M0 24Q16 -6 32 24T64 24"/><circle cx="32" cy="32" r="2"/></g>`; }
class PatternStudio extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { motif: 0, color: hues[0][1], scale: 1, angle: 0, saved: false };
    }
    render() { const { motif, color, scale, angle, saved } = this.state; const setMotif = motif => this.setState({ motif }), setColor = color => this.setState({ color }), setScale = scale => this.setState({ scale }), setAngle = angle => this.setState({ angle }), setSaved = saved => this.setState({ saved }); const markup = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 480 320"><defs><pattern id="work-pattern" width="${64 * scale}" height="${64 * scale}" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle} 240 160)"><g transform="scale(${scale})">${motifMarkup(motif, color)}</g></pattern></defs><rect width="480" height="320" fill="#f2ede1"/><rect x="14" y="14" width="452" height="292" fill="url(#work-pattern)" stroke="${color}" stroke-width=".6"/></svg>`; function exportSvg() { (0, progress_js_1.downloadFile)('铜官窑_我的纹样.svg', markup); (0, progress_js_1.award)('studio'); setSaved(true); } return react_1.default.createElement("section", { className: "exhibit-tool studio-tool", id: "pattern-studio" },
        react_1.default.createElement(ToolHeading, { number: "PATTERN STUDIO / 03", title: "\u7EB9\u6837\u518D\u8BBE\u8BA1\u5DE5\u4F5C\u574A", subtitle: "\u63D0\u53D6\u7EB9\u6837\u7684\u7ED3\u6784\uFF0C\u7528\u91CD\u590D\u3001\u65CB\u8F6C\u4E0E\u91C9\u8272\u5B8C\u6210\u4E2A\u4EBA\u6784\u6210\u3002" }),
        react_1.default.createElement("div", { className: "studio-grid" },
            react_1.default.createElement("div", null,
                react_1.default.createElement("div", { className: "studio-preview", "aria-label": "\u5B9E\u65F6\u7EB9\u6837\u753B\u5E03", dangerouslySetInnerHTML: { __html: markup } }),
                react_1.default.createElement("p", { className: "tool-note" }, "\u82B1\u53F6\u8F6E\u5ED3\u53D6\u81EA\u53C2\u8003\u5668\u7269\u56FE\u50CF\u7684\u9608\u503C\u8F6E\u5ED3\uFF0C\u56E2\u82B1\u4E0E\u5F27\u7EBF\u4E3A\u8BBE\u8BA1\u62BD\u8C61\uFF0C\u5E76\u975E\u6587\u7269\u7CBE\u786E\u590D\u539F\u3002")),
            react_1.default.createElement("div", { className: "studio-controls" },
                react_1.default.createElement("div", null,
                    react_1.default.createElement("span", { className: "control-label" }, "01 / \u9009\u62E9\u7EB9\u6837"),
                    react_1.default.createElement("div", { className: "studio-options" }, motifs.map((m, i) => react_1.default.createElement("button", { key: m, "aria-pressed": motif === i, onClick: () => { setMotif(i); setSaved(false); } }, m)))),
                react_1.default.createElement("div", null,
                    react_1.default.createElement("span", { className: "control-label" }, "02 / \u91C9\u8272\u7075\u611F"),
                    react_1.default.createElement("div", { className: "swatches" }, hues.map(([n, c]) => react_1.default.createElement("button", { key: c, "aria-label": n, "aria-pressed": c === color, onClick: () => { setColor(c); setSaved(false); } },
                        react_1.default.createElement("i", { style: { background: c } }),
                        n)))),
                react_1.default.createElement("label", { className: "control-label" },
                    "03 / \u7EB9\u6837\u5BC6\u5EA6 ",
                    react_1.default.createElement("strong", null,
                        Math.round(scale * 100),
                        "%"),
                    react_1.default.createElement("input", { type: "range", min: ".6", max: "1.6", step: ".1", value: scale, onChange: e => { setScale(+e.target.value); setSaved(false); } })),
                react_1.default.createElement("label", { className: "control-label" },
                    "04 / \u65CB\u8F6C ",
                    react_1.default.createElement("strong", null,
                        angle,
                        "\u00B0"),
                    react_1.default.createElement("span", { className: "dial-wrap" },
                        react_1.default.createElement("button", { type: "button", className: "studio-dial", "aria-label": "\u65CB\u8F6C\u7EB9\u683715\u5EA6", onClick: () => { setAngle((angle + 15) % 105); setSaved(false); }, style: { '--dial-angle': `${angle * 2 - 90}deg` } },
                            react_1.default.createElement("i", null),
                            react_1.default.createElement("b", null,
                                angle,
                                "\u00B0")),
                        react_1.default.createElement("input", { "aria-label": "\u7EB9\u6837\u65CB\u8F6C\u89D2\u5EA6", type: "range", min: "0", max: "90", step: "15", value: angle, onChange: e => { setAngle(+e.target.value); setSaved(false); } }))),
                react_1.default.createElement("button", { className: "lab-action", onClick: exportSvg },
                    "\u5BFC\u51FA\u77E2\u91CF\u7EB9\u6837 SVG ",
                    react_1.default.createElement("span", null, "\u2193")),
                react_1.default.createElement("button", { className: "quiet-button", onClick: () => { setMotif(0); setColor(hues[0][1]); setScale(1); setAngle(0); setSaved(false); } }, "\u6062\u590D\u521D\u59CB\u8BBE\u8BA1 \u21BB"),
                saved && react_1.default.createElement("p", { className: "tool-note", role: "status" }, "\u5DF2\u53D1\u8D77 SVG \u4E0B\u8F7D \u00B7 \u7EB9\u6837\u8BBE\u8BA1\u5370\u7AE0\u5DF2\u89E3\u9501")))); }
}
exports.PatternStudio = PatternStudio;
const destinations = ['voyage', 'belitung', 'patterns', 'restoration', 'lab', 'renaissance', 'dive'];
class Passport extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { stamps: (0, progress_js_1.load)('stamps', []) };
        this.sync = () => this.setState({ stamps: (0, progress_js_1.load)('stamps', []) });
    }
    componentDidMount() { window.addEventListener('museum-progress', this.sync); }
    componentWillUnmount() { window.removeEventListener('museum-progress', this.sync); }
    render() { const { onNavigate, onDive } = this.props, { stamps } = this.state; return react_1.default.createElement("section", { className: "passport-section", id: "passport" },
        react_1.default.createElement("div", { className: "section-container" },
            react_1.default.createElement("div", { className: "section-heading reveal" },
                react_1.default.createElement("div", null,
                    react_1.default.createElement("p", { className: "eyebrow" },
                        react_1.default.createElement("span", { className: "eyebrow-line" }),
                        " \u89C2\u5C55\u7EAA\u5FF5 \u00B7 EXHIBITION PASSPORT"),
                    react_1.default.createElement("h2", null, "\u6536\u96C6\u4F60\u7684\u6D77\u4E1D\u5370\u7AE0")),
                react_1.default.createElement("p", { className: "section-aside" },
                    stamps.length,
                    " / ",
                    progress_js_1.tasks.length,
                    " \u5DF2\u5B8C\u6210 \u00B7 \u6D4F\u89C8\u5668\u672C\u5730\u4FDD\u5B58")),
            react_1.default.createElement("div", { className: "tide-summary" },
                react_1.default.createElement("div", { className: "tide-circle", style: { '--tide': `${100 * stamps.length / progress_js_1.tasks.length}%` } },
                    react_1.default.createElement("span", { className: "tide-water" }),
                    react_1.default.createElement("strong", null,
                        Math.round(stamps.length / progress_js_1.tasks.length * 100),
                        "%")),
                react_1.default.createElement("div", null,
                    react_1.default.createElement("p", { className: "detail-kicker" }, "TIDE OF DISCOVERY"),
                    react_1.default.createElement("h3", null, "\u63A2\u7D22\u6F6E\u6C50"),
                    react_1.default.createElement("p", null, "\u6BCF\u4E00\u679A\u5370\u7AE0\uFF0C\u90FD\u662F\u4E00\u6B21\u65B0\u7684\u53D1\u73B0\u3002"))),
            react_1.default.createElement("div", { className: "passport-grid" }, progress_js_1.tasks.map(([id, name], i) => react_1.default.createElement("button", { key: id, className: stamps.includes(id) ? 'stamp collected' : 'stamp', onClick: () => destinations[i] === 'dive' ? onDive() : destinations[i] === 'lab' ? document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth' }) : onNavigate(destinations[i]) },
                react_1.default.createElement("span", { className: "stamp-seal" },
                    react_1.default.createElement("i", null,
                        "0",
                        i + 1),
                    react_1.default.createElement("strong", null, name),
                    react_1.default.createElement("small", null, stamps.includes(id) ? '已收集' : '待探索')),
                react_1.default.createElement("span", { className: "stamp-arrow" },
                    stamps.includes(id) ? '再次查看' : '开始探索',
                    " \u2197")))),
            react_1.default.createElement("div", { className: "passport-footer" },
                react_1.default.createElement("p", null, "\u5B8C\u6210\u822A\u8DEF\u8282\u70B9\u3001\u6C89\u8239\u9605\u8BFB\u786E\u8BA4\u3001\u7EB9\u6837\u653E\u5927\u6216\u6536\u85CF\u3001\u4E94\u9636\u6BB5\u89C2\u5BDF\u3001\u62FC\u56FE\u3001\u7EB9\u6837\u5BFC\u51FA\u53CA\u6D77\u5E95\u5BFB\u74F7\uFF0C\u5373\u53EF\u83B7\u5F97\u5370\u7AE0\u3002"),
                react_1.default.createElement("button", { className: "quiet-button", onClick: () => { const marks = progress_js_1.tasks.map(([id, n], i) => `<g transform="translate(${100 + (i % 3) * 230} ${160 + Math.floor(i / 3) * 125})"><circle r="48" fill="none" stroke="#8d7354" stroke-dasharray="${stamps.includes(id) ? 'none' : '3 4'}"/><text y="-5" text-anchor="middle" font-size="18" fill="#594738">${n}</text><text y="20" text-anchor="middle" font-size="12" fill="#8d7354">${stamps.includes(id) ? '已探索' : '待探索'}</text></g>`).join(''); (0, progress_js_1.downloadFile)('海丝探索护照.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="660" height="520" viewBox="0 0 660 520"><rect width="660" height="520" fill="#f4efe5"/><rect x="15" y="15" width="630" height="490" fill="none" stroke="#c9b99d"/><text x="330" y="57" text-anchor="middle" font-size="26" fill="#3a3026">海丝探索护照</text><text x="330" y="89" text-anchor="middle" fill="#8d7354" font-size="13">${stamps.length} / ${progress_js_1.tasks.length} · TONGGUAN YAO</text>${marks}</svg>`); } }, "\u4FDD\u5B58\u7EAA\u5FF5\u5361 \u2193")))); }
}
exports.Passport = Passport;
class FinishReading extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { done: (0, progress_js_1.load)('stamps', []).includes('belitung') };
    }
    render() { const { done } = this.state; const setDone = done => this.setState({ done }); return react_1.default.createElement("div", { className: "reading-finish" },
        react_1.default.createElement("p", null, done ? '已收集沉船档案印章。' : '读完本专题？收集你的沉船档案印章。'),
        react_1.default.createElement("button", { className: "quiet-button", onClick: () => { (0, progress_js_1.award)('belitung'); setDone(true); }, disabled: done }, done ? '✓ 已收集' : '完成阅读 · 领取印章 ↗')); }
}
exports.FinishReading = FinishReading;

});
