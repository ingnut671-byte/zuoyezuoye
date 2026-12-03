window.__register("/src/components/HoverLens.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = HoverLens;
const react_1 = __importDefault(require("react"));
// Duplicate the existing exhibit image, not an invented texture. CSS clips the magnified layer.
function HoverLens({ image }) {
    return react_1.default.createElement("span", { className: "hover-lens-layer", "aria-hidden": "true" },
        react_1.default.createElement("span", { className: "hover-lens", "aria-hidden": "true" },
            react_1.default.createElement("img", { src: `./images/${image}`, alt: "", loading: "lazy" })),
        react_1.default.createElement("span", { className: "hover-lens-ring", "aria-hidden": "true" }),
        react_1.default.createElement("span", { className: "hover-lens-caption", "aria-hidden": "true" }, "\u5C40\u90E8\u89C2\u5BDF \u00B7 1.6\u00D7"));
}

});
