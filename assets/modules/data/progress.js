window.__register("/src/data/progress.js", function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tasks = void 0;
exports.load = load;
exports.save = save;
exports.award = award;
exports.toggleFavorite = toggleFavorite;
exports.downloadFile = downloadFile;
exports.tasks = [['voyage', '航路探索'], ['belitung', '沉船档案'], ['observe', '纹样鉴赏'], ['restore', '数字修复'], ['puzzle', '碎瓷拼合'], ['studio', '纹样设计'], ['dive', '沉海寻瓷']];
function load(key, fallback) { try {
    return JSON.parse(localStorage.getItem('tongguan-v2-' + key)) ?? fallback;
}
catch {
    return fallback;
} }
function save(key, value) { try {
    localStorage.setItem('tongguan-v2-' + key, JSON.stringify(value));
}
catch { } window.dispatchEvent(new Event('museum-progress')); }
function award(id) { const list = load('stamps', []); if (!list.includes(id))
    save('stamps', [...list, id]); }
function toggleFavorite(index) { const list = load('favorites', []); const next = list.includes(index) ? list.filter(n => n !== index) : [...list, index]; save('favorites', next); return next; }
function downloadFile(name, text, type = 'image/svg+xml') { const url = URL.createObjectURL(new Blob([text], { type })); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }

});
