window.__register("/src/components/SiltBrush.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SiltBrush = void 0;
const react_1 = __importDefault(require("react"));
class SiltBrush extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.erase = (x, y) => { const ctx = this.ctx; ctx.save(); ctx.globalCompositeOperation = 'destination-out'; const r = 45, g = ctx.createRadialGradient(x, y, 13, x, y, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.55, 'rgba(0,0,0,.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); };
        this.update = () => { if (this.raf)
            return; this.raf = requestAnimationFrame(() => { this.raf = 0; const a = this.ctx.getImageData(0, 0, 420, 420).data; let count = 0, n = 0; for (let y = 0; y < 420; y += 7)
            for (let x = 0; x < 420; x += 7) {
                if (Math.hypot(x - 210, y - 210) > 210)
                    continue;
                count += 1 - a[(y * 420 + x) * 4 + 3] / 255;
                n++;
            } this.props.onProgress(Math.round(count / n * 100)); }); };
        this.stroke = e => { const b = this.canvas.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 420, y = (e.clientY - b.top) / b.height * 420; if (this.last) {
            const d = Math.hypot(x - this.last.x, y - this.last.y), n = Math.max(1, Math.ceil(d / 8));
            for (let i = 1; i <= n; i++)
                this.erase(this.last.x + (x - this.last.x) * i / n, this.last.y + (y - this.last.y) * i / n);
        }
        else
            this.erase(x, y); this.last = { x, y }; this.update(); };
        this.assist = () => { for (let j = 0; j < 12; j++) {
            const i = this.assistIndex++ % 49;
            this.erase(30 + i % 7 * 60, 30 + Math.floor(i / 7) * 60);
            this.erase(30 + i % 7 * 60, 30 + Math.floor(i / 7) * 60);
        } this.update(); };
    }
    componentDidMount() { const c = this.canvas, ctx = c.getContext('2d', { willReadFrequently: true }); this.ctx = ctx; const w = c.width, h = c.height; let seed = 17; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; const image = ctx.createImageData(w, h); for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4, n = (rnd() - .5) * 30 + Math.sin(x * .035 + y * .018) * 8 + Math.sin(y * .06) * 6;
            image.data[i] = 151 + n;
            image.data[i + 1] = 139 + n;
            image.data[i + 2] = 114 + n;
            image.data[i + 3] = 255;
        } ctx.putImageData(image, 0, 0); for (let i = 0; i < 1800; i++) {
        ctx.fillStyle = i % 2 ? 'rgba(77,65,46,.16)' : 'rgba(239,220,174,.22)';
        ctx.beginPath();
        ctx.arc(rnd() * w, rnd() * h, .4 + rnd() * 2.1, 0, Math.PI * 2);
        ctx.fill();
    } this.assistIndex = 0; c.onpointerdown = e => { c.setPointerCapture(e.pointerId); this.last = null; this.stroke(e); }; c.onpointermove = e => { if (this.last)
        this.stroke(e); }; c.onpointerup = c.onpointercancel = c.onlostpointercapture = () => this.last = null; }
    componentWillUnmount() { cancelAnimationFrame(this.raf); }
    render() { return react_1.default.createElement("div", { className: "silt-canvas natural-silt" },
        react_1.default.createElement("img", { src: this.props.src, alt: this.props.name }),
        react_1.default.createElement("canvas", { ref: el => this.canvas = el, width: "420", height: "420", "aria-label": "\u62D6\u52A8\u64E6\u62ED\u6CE5\u6C99" }),
        react_1.default.createElement("span", { className: "brush-guide", "aria-hidden": "true" }, "\u6309\u4F4F\u5E76\u64E6\u62ED")); }
}
exports.SiltBrush = SiltBrush;

});
