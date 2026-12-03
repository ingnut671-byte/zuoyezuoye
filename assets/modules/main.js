window.__register("/src/main.jsx", function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const client_1 = __importStar(require("react-dom/client"));
const App_jsx_1 = __importDefault(require("./App.jsx"));
const pointerMotion_js_1 = require("./motion/pointerMotion.js");
const microMotion_js_1 = require("./motion/microMotion.js");
const rootElement = document.getElementById('root');
if (!rootElement) {
    throw new Error('未找到 #root 根节点，请检查 index.html。');
}
if (typeof client_1.createRoot === "function")
    (0, client_1.createRoot)(rootElement).render(react_1.default.createElement(App_jsx_1.default, null));
else
    client_1.default.render(react_1.default.createElement(App_jsx_1.default, null), rootElement);
(0, pointerMotion_js_1.installPointerMotion)();
(0, microMotion_js_1.installMicroMotion)();

});
