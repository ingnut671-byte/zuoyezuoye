window.__register("/src/components/ProcessSection.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RestorationTool = void 0;
exports.default = ProcessSection;
const react_1 = __importDefault(require("react"));
const progress_js_1 = require("../data/progress.js");
const steps = [['文物扫描', 'Image capture', '记录器物外观、釉色和原始笔迹；网格与扫描动效是图像记录示意。', 'scan'], ['瑕疵标注', 'Condition mapping', '观察并标记可见疑似裂纹、磨损与缺损区域。三处为图像观察示例，未经文物检测。', 'condition'], ['线条重构', 'Contour study', '用明暗阈值分离现存深色笔迹；不填补缺失，保留不确定的图形。', 'contour'], ['色彩还原', 'Color study', '适度调整饱和度和对比度，观察不同色彩处理方案。处理后的颜色并非经检测的历史原色。', 'color'], ['矢量提取', 'Vector extraction', '从中央花叶纹中提取可辨认的深色轮廓，作为当代设计的辅助素材。', 'vector']];
class RestorationTool extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { active: 0, compare: 65, seen: [0] };
    }
    render() {
        const { active, compare, seen } = this.state;
        const setActive = active => this.setState({ active }), setCompare = compare => this.setState({ compare }), setSeen = seen => this.setState({ seen });
        const step = steps[active];
        function select(i) { setActive(i); const next = [...new Set([...seen, i])]; setSeen(next); if (next.length === 5)
            (0, progress_js_1.award)('restore'); }
        return react_1.default.createElement("div", { className: "restoration-tool" },
            react_1.default.createElement("ol", { className: "process-steps" }, steps.map(([title, en, desc, stage], i) => react_1.default.createElement("li", { className: "process-step", key: title },
                react_1.default.createElement("button", { type: "button", className: `process-control${active === i ? ' selected' : ''}`, "aria-pressed": active === i, onClick: () => select(i) },
                    react_1.default.createElement("span", { className: "process-node" }),
                    react_1.default.createElement("span", { className: "process-icon" },
                        "0",
                        i + 1),
                    react_1.default.createElement("strong", null, title),
                    react_1.default.createElement("small", null, en),
                    react_1.default.createElement("span", { className: "stage-hover-preview", "aria-hidden": "true" },
                        react_1.default.createElement("img", { src: `./images/stage-${stage}.webp`, alt: "", loading: "lazy" }),
                        react_1.default.createElement("span", null,
                            title,
                            " \u00B7 \u56FE\u50CF\u9884\u89C8")))))),
            react_1.default.createElement("div", { className: "process-interaction" },
                react_1.default.createElement("div", { className: "process-view derived-view" },
                    react_1.default.createElement("img", { src: "./images/puzzle-board.webp", alt: "\u9EC4\u5730\u82B1\u53F6\u7EB9\u7897\u539F\u59CB\u56FE\u50CF" }),
                    react_1.default.createElement("div", { className: "process-overlay", style: { clipPath: `inset(0 ${100 - compare}% 0 0)` }, key: active },
                        react_1.default.createElement("img", { src: `./images/stage-${step[3]}.webp`, alt: `${step[0]}图像处理示意` }),
                        active === 0 && react_1.default.createElement("div", { className: "moving-scan", "aria-hidden": "true" })),
                    react_1.default.createElement("span", { className: "process-divider", style: { left: `${compare}%` } }),
                    react_1.default.createElement("span", { className: "scan-tag" },
                        step[0],
                        " \u00B7 \u793A\u610F"),
                    react_1.default.createElement("span", { className: "original-tag" }, "\u539F\u59CB\u56FE\u50CF")),
                react_1.default.createElement("div", { className: "process-explain", key: active },
                    react_1.default.createElement("p", { className: "lab-kicker" },
                        "STAGE 0",
                        active + 1,
                        " / 05 \u00B7 ",
                        seen.length,
                        "/5 \u5DF2\u89C2\u5BDF"),
                    react_1.default.createElement("h3", null, step[0]),
                    react_1.default.createElement("p", null, step[2]),
                    react_1.default.createElement("label", null,
                        "\u62D6\u52A8\u6ED1\u6746 \u00B7 \u539F\u59CB\u4E0E\u5904\u7406\u56FE\u50CF\u5BF9\u6BD4 ",
                        react_1.default.createElement("input", { type: "range", min: "0", max: "100", value: compare, "aria-label": "\u539F\u59CB\u548C\u5904\u7406\u56FE\u50CF\u5BF9\u6BD4", onChange: e => setCompare(+e.target.value) })),
                    react_1.default.createElement("small", null, "\u8BFE\u7A0B\u56FE\u50CF\u5904\u7406\u7EC3\u4E60\uFF0C\u4E0D\u4EE3\u8868\u771F\u5B9E\u4FEE\u590D\u7ED3\u679C\u3002"),
                    seen.length === 5 && react_1.default.createElement("p", { className: "restore-earned", role: "status" }, "\u2713 \u4E94\u9636\u6BB5\u89C2\u5BDF\u5B8C\u6210 \u00B7 \u5370\u7AE0\u5DF2\u89E3\u9501"))));
    }
}
exports.RestorationTool = RestorationTool;
function ProcessSection({ onNavigate }) { return react_1.default.createElement("section", { className: "process-section", id: "process" },
    react_1.default.createElement("div", { className: "section-container" },
        react_1.default.createElement("div", { className: "reveal" },
            react_1.default.createElement("p", { className: "eyebrow eyebrow-gold" },
                react_1.default.createElement("span", { className: "eyebrow-line" }),
                " \u6570\u5B57\u4FEE\u590D \u00B7 DIGITAL RESTORATION"),
            react_1.default.createElement("h2", null, "\u8BA9\u5343\u5E74\u7EB9\u6837\u91CD\u73B0\u4E8E\u4E16"),
            react_1.default.createElement("p", { className: "process-intro" }, "\u70B9\u51FB\u4E94\u4E2A\u9636\u6BB5\uFF0C\u89C2\u5BDF\u6570\u5B57\u56FE\u50CF\u8BB0\u5F55\u3001\u8F6E\u5ED3\u63D0\u53D6\u4E0E\u7EB9\u6837\u518D\u8BBE\u8BA1\u7684\u65B9\u6CD5\u3002")),
        react_1.default.createElement(RestorationTool, null),
        react_1.default.createElement("div", { className: "process-more reveal" },
            react_1.default.createElement("button", { className: "section-cta section-cta-light", type: "button", onClick: () => onNavigate('restoration') },
                "\u6DF1\u5165\u4E86\u89E3\u6570\u5B57\u4FEE\u590D\u65B9\u6CD5 ",
                react_1.default.createElement("span", null, "\u2197"))))); }

});
