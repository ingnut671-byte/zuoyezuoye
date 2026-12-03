window.__register("/src/components/HeroSection.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const slides_js_1 = require("../data/slides.js");
const TITLES = ['扬帆', '海上航行', '沉眠千年', '数字重现'];
class HeroSection extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { active: 0, audio: false };
        this.track = { current: null };
        this.progress = { current: null };
        this.raf = null;
        this.reduced = false;
        this.stopAudio = () => { try {
            this.audioContext?.close();
        }
        catch { } this.audioContext = null; };
        this.toggleAudio = async () => { if (this.state.audio) {
            this.stopAudio();
            this.setState({ audio: false });
            return;
        } try {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx)
                return;
            const ctx = new Ctx();
            this.audioContext = ctx;
            const length = ctx.sampleRate * 6, buf = ctx.createBuffer(1, length, ctx.sampleRate), data = buf.getChannelData(0);
            let v = 0;
            for (let i = 0; i < length; i++) {
                v = (v + .03 * (Math.random() * 2 - 1)) / 1.03;
                data[i] = v * 3;
            }
            const source = ctx.createBufferSource();
            source.buffer = buf;
            source.loop = true;
            const low = ctx.createBiquadFilter();
            low.type = "lowpass";
            low.frequency.value = 470;
            const gain = ctx.createGain();
            gain.gain.value = .095;
            source.connect(low);
            low.connect(gain);
            gain.connect(ctx.destination);
            source.start();
            await ctx.resume();
            this.setState({ audio: true });
        }
        catch {
            this.stopAudio();
        } };
        this.queue = () => { if (this.raf !== null)
            return; this.raf = requestAnimationFrame(() => { this.raf = null; const el = this.track.current; if (!el || this.reduced)
            return; const travel = Math.max(1, el.offsetHeight - el.querySelector('.hero').offsetHeight); const pct = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / travel)); const active = Math.min(3, Math.floor(pct * 4)); if (active !== this.state.active)
            this.setState({ active }); if (this.progress.current)
            this.progress.current.style.width = `${pct * 100}%`; }); };
        this.switchTo = (index) => { if (this.reduced) {
            this.setState({ active: index });
            return;
        } const el = this.track.current; if (!el)
            return; const travel = el.offsetHeight - el.querySelector('.hero').offsetHeight; const top = window.scrollY + el.getBoundingClientRect().top + travel * (index === 0 ? 0 : (index + .12) / 4); window.scrollTo({ top, behavior: 'smooth' }); };
    }
    componentDidMount() { this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches; window.addEventListener('scroll', this.queue, { passive: true }); window.addEventListener('resize', this.queue); this.queue(); }
    componentWillUnmount() { this.stopAudio(); window.removeEventListener('scroll', this.queue); window.removeEventListener('resize', this.queue); if (this.raf !== null)
        cancelAnimationFrame(this.raf); }
    render() { const { active } = this.state, slide = slides_js_1.slides[active]; return react_1.default.createElement("div", { className: "hero-track", ref: el => { this.track.current = el; } },
        react_1.default.createElement("section", { className: "hero", id: "hero", "aria-label": "\u6D77\u4E0A\u4E1D\u7EF8\u4E4B\u8DEF\uFF0C\u6EDA\u52A8\u822A\u6D77\u6545\u4E8B" },
            react_1.default.createElement("div", { className: "hero-images", "aria-hidden": "true" }, slides_js_1.slides.map((_, i) => react_1.default.createElement("div", { className: `hero-image${active === i ? ' active' : ''}`, key: i, style: { backgroundImage: `url('./images/hero-${i + 1}.webp')` } }))),
            react_1.default.createElement("div", { className: "hero-shade" }),
            react_1.default.createElement("div", { className: "hero-pointer", "aria-hidden": "true" },
                react_1.default.createElement("svg", { viewBox: "0 0 80 80" },
                    react_1.default.createElement("circle", { cx: "40", cy: "40", r: "30", fill: "none", stroke: "currentColor", strokeDasharray: "1 5" }),
                    react_1.default.createElement("circle", { cx: "40", cy: "40", r: "23", fill: "none", stroke: "currentColor", strokeWidth: ".7" }),
                    react_1.default.createElement("path", { d: "M40 4V14 M40 66V76 M4 40H14 M66 40H76", stroke: "currentColor", strokeWidth: "1" }),
                    react_1.default.createElement("g", { className: "compass-needle" },
                        react_1.default.createElement("path", { d: "M40 19L46 40 40 37 34 40Z", fill: "currentColor" }),
                        react_1.default.createElement("path", { d: "M40 61L34 40 40 43 46 40Z", fill: "none", stroke: "currentColor" })),
                    react_1.default.createElement("circle", { cx: "40", cy: "40", r: "2", fill: "currentColor" })),
                react_1.default.createElement("span", null, "\u822A\u8FF9\u63A2\u7D22")),
            react_1.default.createElement("button", { className: "hero-audio", "aria-pressed": this.state.audio, type: "button", onClick: this.toggleAudio }, this.state.audio ? '声景 · 开' : '声景 · 关'),
            react_1.default.createElement("div", { className: "hero-label" }, slide.label),
            react_1.default.createElement("div", { className: "hero-content hero-copy-enter", key: active },
                react_1.default.createElement("p", { className: "hero-era" }, slide.era),
                react_1.default.createElement("h1", null, slide.title),
                react_1.default.createElement("p", { className: "hero-description" }, slide.desc),
                react_1.default.createElement("button", { className: "hero-explore", onClick: () => this.props.onNavigate('voyage') },
                    "\u5F00\u542F\u6D77\u4E0A\u65C5\u7A0B ",
                    react_1.default.createElement("span", null, "\u2197"))),
            react_1.default.createElement("div", { className: "hero-controls" },
                react_1.default.createElement("span", { className: "hero-scene-index" },
                    "0",
                    active + 1,
                    " / 04"),
                react_1.default.createElement("div", { className: "hero-dots", role: "group", "aria-label": "\u822A\u6D77\u6545\u4E8B\u573A\u666F\u5207\u6362" }, slides_js_1.slides.map((_, i) => react_1.default.createElement("button", { key: i, className: `hero-dot${active === i ? ' active' : ''}`, "aria-label": `场景${i + 1}：${TITLES[i]}`, "aria-current": active === i ? 'true' : undefined, onClick: () => this.switchTo(i) }))),
                react_1.default.createElement("a", { href: "#story", className: "scroll-prompt", onClick: e => { e.preventDefault(); document.getElementById('story')?.scrollIntoView({ behavior: this.reduced ? 'auto' : 'smooth' }); } },
                    "\u8FDB\u5165\u5C55\u5385 ",
                    react_1.default.createElement("span", { className: "scroll-mouse", "aria-hidden": "true" }))),
            react_1.default.createElement("button", { className: "hero-skip", onClick: () => document.getElementById('story')?.scrollIntoView({ behavior: this.reduced ? 'auto' : 'smooth' }) }, "\u8DF3\u8FC7\u53D9\u4E8B \u2193"),
            react_1.default.createElement("div", { className: "hero-progress", "aria-hidden": "true" },
                react_1.default.createElement("span", { ref: el => { this.progress.current = el; } })))); }
}
exports.default = HeroSection;

});
