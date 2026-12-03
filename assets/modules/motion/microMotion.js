window.__register("/src/motion/microMotion.js", function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.installMicroMotion = installMicroMotion;
// Shared moving selection surface; keeps the existing controls and semantics.
function installMicroMotion() {
    const root = document.getElementById('root');
    if (!root)
        return;
    let frame = 0;
    const sync = () => { frame = 0; root.querySelectorAll('.lab-tabs,.port-tabs,.archive-filter,.studio-options').forEach(group => { const active = group.querySelector('button[aria-pressed="true"]'); if (!active)
        return; const b = group.getBoundingClientRect(), a = active.getBoundingClientRect(); if (!b.width || !a.width)
        return; group.classList.add('moving-selection'); group.style.setProperty('--select-x', `${a.left - b.left - group.clientLeft}px`); group.style.setProperty('--select-y', `${a.top - b.top - group.clientTop}px`); group.style.setProperty('--select-w', `${a.width}px`); group.style.setProperty('--select-h', `${a.height}px`); }); };
    const queue = () => { if (!frame)
        frame = requestAnimationFrame(sync); };
    new MutationObserver(queue).observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed'] });
    window.addEventListener('resize', queue);
    window.addEventListener('load', queue);
    queue();
    root.addEventListener('click', e => { const b = e.target.closest?.('.favorite-icon,.favor-button'); if (!b || matchMedia('(prefers-reduced-motion: reduce)').matches)
        return; b.animate?.([{ transform: 'scale(.85)' }, { transform: 'scale(1.14)' }, { transform: 'scale(1)' }], { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' }); });
}

});
