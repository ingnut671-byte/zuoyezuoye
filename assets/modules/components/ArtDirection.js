window.__register("/src/components/ArtDirection.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GlazeField = exports.ExhibitionCover = void 0;
exports.Motif = Motif;
exports.PatternEcho = PatternEcho;
const react_1 = __importDefault(require("react"));
const vectorPaths_js_1 = require("../data/vectorPaths.js");
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function Motif({ className = '', ...props }) { return react_1.default.createElement("svg", { className: className, viewBox: "0 0 460 430", "aria-hidden": "true", ...props },
    react_1.default.createElement("path", { d: vectorPaths_js_1.vectorPaths.join(' '), fill: "currentColor", fillRule: "evenodd" })); }
class ExhibitionCover extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.cover = null;
        this.frame = 0;
        this.update = () => { this.frame = 0; const el = this.cover; if (!el || reduced())
            return; const p = Math.max(0, Math.min(1, -el.getBoundingClientRect().top / el.offsetHeight)); el.style.setProperty('--cover-progress', p.toFixed(3)); };
        this.queue = () => { if (!this.frame)
            this.frame = requestAnimationFrame(this.update); };
    }
    componentDidMount() { window.addEventListener('scroll', this.queue, { passive: true }); }
    componentWillUnmount() { window.removeEventListener('scroll', this.queue); cancelAnimationFrame(this.frame); }
    render() {
        const { onNavigate } = this.props;
        const scroll = () => document.getElementById('hero')?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' });
        return react_1.default.createElement("section", { className: "art-cover", ref: el => this.cover = el, "aria-label": "\u91C9\u4E0B\u5343\u5E74 \u00B7 \u6570\u5B57\u5C55\u89C8" },
            react_1.default.createElement("div", { className: "art-cover-grid" },
                react_1.default.createElement("div", { className: "art-cover-copy" },
                    react_1.default.createElement("p", { className: "art-eyebrow" },
                        react_1.default.createElement("i", null),
                        " DIGITAL EXHIBITION ",
                        react_1.default.createElement("span", null, " / 01")),
                    react_1.default.createElement("h1", null,
                        "\u91C9\u4E0B",
                        react_1.default.createElement("br", null),
                        react_1.default.createElement("em", null,
                            "\u5343\u5E74",
                            react_1.default.createElement("span", null, "\u3002"))),
                    react_1.default.createElement("p", { className: "art-english" },
                        "BEYOND",
                        react_1.default.createElement("br", null),
                        " THE GLAZE"),
                    react_1.default.createElement("p", { className: "art-intro" },
                        "\u4E00\u4EF6\u74F7\u5668\uFF0C\u8DE8\u8D8A\u5C71\u6D77\u4E0E\u65F6\u95F4\u3002",
                        react_1.default.createElement("br", null),
                        "\u4ECE\u5510\u4EE3\u94DC\u5B98\u7A91\uFF0C\u5230\u9ED1\u77F3\u53F7\uFF0C\u518D\u5230\u4ECA\u65E5\u7684\u6570\u5B57\u65B0\u751F\u3002"),
                    react_1.default.createElement("div", { className: "art-actions" },
                        react_1.default.createElement("button", { className: "art-link", onClick: scroll },
                            "\u968F\u5668\u7269\u8FDC\u884C ",
                            react_1.default.createElement("span", null, "\u2198")),
                        react_1.default.createElement("button", { className: "art-link secondary", onClick: () => onNavigate('patterns') },
                            "\u8FDB\u5165\u7EB9\u9970\u56FE\u9274 ",
                            react_1.default.createElement("span", null, "\u2197")))),
                react_1.default.createElement("div", { className: "art-cover-visual" },
                    react_1.default.createElement("div", { className: "art-plate-field" },
                        react_1.default.createElement("span", { className: "art-orbit orbit-one" }),
                        react_1.default.createElement("span", { className: "art-orbit orbit-two" }),
                        react_1.default.createElement("span", { className: "art-axis" }),
                        react_1.default.createElement("span", { className: "art-figure-number" },
                            "FIG. 01",
                            react_1.default.createElement("br", null),
                            "9TH CENTURY"),
                        react_1.default.createElement(Motif, { className: "art-cover-motif" }),
                        react_1.default.createElement("img", { className: "art-plate", src: "./images/artifact-03.webp", alt: "\u7EFF\u8910\u5F69\u653E\u5C04\u7EB9\u76D8\uFF0C\u9879\u76EE\u53C2\u8003\u5668\u7269", fetchPriority: "high" }),
                        react_1.default.createElement("span", { className: "art-cross" }, "+")),
                    react_1.default.createElement("div", { className: "art-caption" },
                        react_1.default.createElement("span", null,
                            "\u7EFF\u8910\u5F69\u653E\u5C04\u7EB9\u76D8 ",
                            react_1.default.createElement("small", null, " / \u9879\u76EE\u53C2\u8003\u56FE\u50CF")),
                        react_1.default.createElement("span", null, "03 \u2014 15")))),
            react_1.default.createElement("div", { className: "art-cover-bottom" },
                react_1.default.createElement("span", null, "\u957F\u6C99\u94DC\u5B98\u7A91 \u00B7 \u6D77\u4E0A\u4E1D\u7EF8\u4E4B\u8DEF"),
                react_1.default.createElement("span", { className: "art-scroll-cue" },
                    "SCROLL TO EXPLORE ",
                    react_1.default.createElement("i", null, "\u2193"))));
    }
}
exports.ExhibitionCover = ExhibitionCover;
// Canvas contour field: responds to a pointer, uses damped motion and sleeps off-screen.
class GlazeField extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { mode: 0 };
        this.canvas = null;
        this.api = null;
    }
    componentDidMount() {
        const el = this.canvas, ctx = el.getContext('2d');
        if (!ctx)
            return;
        let w = 0, h = 0, dpr = 1, raf = 0, visible = false, dirty = true, phase = 0, targetPhase = 0, px = .5, py = .5, tx = .5, ty = .5, power = 0, targetPower = 0;
        const colors = [['#71836b', '#a8b59a', '#c7a069', '#a15c43'], ['#a15c43', '#d1a36f', '#8d9c80', '#52674e'], ['#435b50', '#9cae95', '#b89b6b', '#c4cbb5']];
        let palette = 0;
        function draw() { raf = 0; if (!visible)
            return; const r = reduced(); const k = r ? 1 : .085; px += (tx - px) * k; py += (ty - py) * k; power += (targetPower - power) * k; phase += (targetPhase - phase) * k; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#e9e8d9'; ctx.fillRect(0, 0, w, h); const c = colors[palette]; for (let j = 0; j < 3; j++) {
            const gx = w * (.35 + j * .16), gy = h * (.48 + .13 * Math.sin(j * 2 + phase));
            const wash = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.min(w, h) * .46);
            wash.addColorStop(0, c[j] + '2b');
            wash.addColorStop(1, c[j] + '00');
            ctx.fillStyle = wash;
            ctx.fillRect(0, 0, w, h);
        } const cx = w * .53, cy = h * .49, base = Math.min(w, h) * .40; for (let j = 0; j < 35; j++) {
            const t = j / 34;
            ctx.beginPath();
            for (let i = 0; i <= 160; i++) {
                const a = i / 160 * Math.PI * 2;
                const ripple = Math.cos(a * 6 + phase) * (.11 + .035 * Math.sin(t * 5 + phase)) + Math.sin(a * 3 - phase) * .08;
                const rr = base * (.15 + t * .98) * (1 + ripple);
                let x = cx + Math.cos(a) * rr * 1.32, y = cy + Math.sin(a) * rr * .89;
                const dx = x - px * w, dy = y - py * h, dist = Math.hypot(dx, dy), force = power * Math.exp(-dist * dist / (base * base * .32));
                x += dx * force * .55;
                y += dy * force * .55;
                if (i === 0)
                    ctx.moveTo(x, y);
                else
                    ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.strokeStyle = c[Math.floor(j / 9) % 4];
            ctx.globalAlpha = .25 + t * .5;
            ctx.lineWidth = j % 6 === 0 ? 1.65 : .7;
            ctx.stroke();
        } ctx.globalAlpha = 1; dirty = false; if (Math.abs(px - tx) + Math.abs(py - ty) + Math.abs(power - targetPower) + Math.abs(phase - targetPhase) > .002)
            raf = requestAnimationFrame(draw); }
        function schedule() { dirty = true; if (visible && !raf)
            raf = requestAnimationFrame(draw); }
        function size() { const b = el.getBoundingClientRect(); w = b.width; h = b.height; dpr = Math.min(devicePixelRatio || 1, 1.7); el.width = Math.round(w * dpr); el.height = Math.round(h * dpr); schedule(); }
        const resize = new ResizeObserver(size);
        resize.observe(el);
        const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible)
            schedule();
        else if (raf) {
            cancelAnimationFrame(raf);
            raf = 0;
        } }, { threshold: .02 });
        observer.observe(el);
        const move = e => { const b = el.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width; ty = (e.clientY - b.top) / b.height; targetPower = .8; schedule(); };
        const leave = () => { targetPower = 0; schedule(); };
        const press = e => { if (e.pointerType === 'touch')
            el.setPointerCapture(e.pointerId); targetPhase += Math.PI / 4; move(e); };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerdown', press);
        el.addEventListener('pointerleave', leave);
        el.addEventListener('pointerup', leave);
        el.addEventListener('pointercancel', leave);
        this.api = { change(i) { palette = i; targetPhase += Math.PI / 2; schedule(); } };
        size();
        this.cleanup = () => { resize.disconnect(); observer.disconnect(); cancelAnimationFrame(raf); el.removeEventListener('pointermove', move); el.removeEventListener('pointerdown', press); el.removeEventListener('pointerleave', leave); el.removeEventListener('pointerup', leave); el.removeEventListener('pointercancel', leave); this.api = null; };
    }
    componentWillUnmount() { this.cleanup?.(); }
    render() {
        const { mode } = this.state;
        const change = () => { const next = (mode + 1) % 3; this.setState({ mode: next }); this.api?.change(next); };
        return react_1.default.createElement("section", { className: "glaze-installation", "aria-label": "\u91C9\u4E0B\u4E07\u8C61\uFF0C\u4E92\u52A8\u6570\u5B57\u827A\u672F" },
            react_1.default.createElement("div", { className: "glaze-copy" },
                react_1.default.createElement("p", { className: "art-eyebrow" },
                    react_1.default.createElement("i", null),
                    " DIGITAL INSTALLATION / 01"),
                react_1.default.createElement("h2", null, "\u91C9\u4E0B\u4E07\u8C61"),
                react_1.default.createElement("p", null,
                    "\u4EE5\u94DC\u5B98\u7A91\u56E2\u82B1\u7684\u653E\u5C04\u7ED3\u6784\u4E3A\u7075\u611F\u3002",
                    react_1.default.createElement("br", null),
                    "\u8F7B\u89E6\u7EBF\u6761\uFF0C\u8BA9\u91C9\u8272\u4E0E\u7EB9\u6837\u91CD\u65B0\u6D41\u52A8\u3002"),
                react_1.default.createElement("button", { className: "art-link", onClick: change },
                    "\u91CD\u7EC4\u7EB9\u6837 ",
                    react_1.default.createElement("span", null, "\u21BB"))),
            react_1.default.createElement("div", { className: "glaze-field" },
                react_1.default.createElement("canvas", { ref: el => this.canvas = el, "aria-label": "\u9F20\u6807\u79FB\u52A8\u6216\u89E6\u6478\u53EF\u6270\u52A8\u56E2\u82B1\u5F62\u7B49\u9AD8\u7EBF" }),
                react_1.default.createElement("span", { className: "glaze-field-note" },
                    ['青釉 / CELADON', '赭彩 / OCHRE', '墨绿 / INK'][mode],
                    " \u00B7 0",
                    mode + 1,
                    " / 03"),
                react_1.default.createElement("span", { className: "glaze-field-hint" }, "MOVE / TOUCH")),
            react_1.default.createElement("div", { className: "glaze-foot" },
                react_1.default.createElement("span", null, "\u7EB9\u6837\u7ED3\u6784 \u00D7 \u91C9\u8272\u7075\u611F"),
                react_1.default.createElement("span", null, "\u6570\u5B57\u827A\u672F\u6F14\u7ECE \u00B7 \u975E\u6587\u7269\u590D\u539F")));
    }
}
exports.GlazeField = GlazeField;
function PatternEcho({ entry }) { return react_1.default.createElement("span", { className: "pattern-echo", "aria-hidden": "true" },
    react_1.default.createElement("img", { src: `./images/echo-${entry.original}`, alt: "", loading: "lazy" }),
    react_1.default.createElement("span", null, "\u7EB9\u6837\u8F6E\u5ED3 / \u56FE\u50CF\u63D0\u53D6")); }

});
