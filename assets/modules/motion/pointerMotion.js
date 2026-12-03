window.__register("/src/motion/pointerMotion.js", function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.installPointerMotion = installPointerMotion;
// Pointer-aware exhibit effects. No React state updates on mousemove.
const surfaces = '.hero,.card-image,.detail-pattern-image,.explore-hub-image,.design-image,.detail-project-image,.story-photo,.studio-preview,.quiz-visual';
const clickTargets = 'button:not(:disabled),.site-nav a,.scroll-prompt';
function installPointerMotion() {
    const root = document.getElementById('root');
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let active = null, frame = 0, last = null;
    const reset = () => {
        if (active) {
            active.classList.remove('pointer-active');
            active.style.removeProperty('--pointer-x');
            active.style.removeProperty('--pointer-y');
            active.style.removeProperty('--motion-dx');
            active.style.removeProperty('--motion-dy');
        }
        active = null;
        last = null;
        if (frame)
            cancelAnimationFrame(frame);
        frame = 0;
    };
    const update = () => {
        frame = 0;
        if (!active || !active.isConnected || !last || reduced.matches || !fine.matches) {
            reset();
            return;
        }
        const b = active.getBoundingClientRect();
        if (!b.width || !b.height || last.x < b.left || last.x > b.right || last.y < b.top || last.y > b.bottom) {
            reset();
            return;
        }
        const x = (last.x - b.left) / b.width, y = (last.y - b.top) / b.height;
        active.style.setProperty('--pointer-x', `${x * 100}%`);
        active.style.setProperty('--pointer-y', `${y * 100}%`);
        active.style.setProperty('--motion-dx', `${(x - .5) * -20}px`);
        active.style.setProperty('--motion-dy', `${(y - .5) * -14}px`);
        active.classList.add('pointer-active');
    };
    const move = e => {
        if (!fine.matches || reduced.matches || e.pointerType !== 'mouse') {
            reset();
            return;
        }
        const el = e.target instanceof Element ? e.target.closest(surfaces) : null;
        const next = el && !(el.matches('.hero') && e.target.closest('button,a')) ? el : null;
        if (next !== active) {
            reset();
            active = next;
        }
        if (!active)
            return;
        last = { x: e.clientX, y: e.clientY };
        if (!frame)
            frame = requestAnimationFrame(update);
    };
    const leave = e => { if (active && (!e.relatedTarget || !active.contains(e.relatedTarget)))
        reset(); };
    const click = e => {
        if (reduced.matches || e.detail === 0 || !(e.target instanceof Element))
            return;
        const target = e.target.closest(clickTargets);
        if (!target || !root.contains(target) || !target.getClientRects().length || !Element.prototype.animate)
            return;
        // Fixed, short-lived ripple; never changes button layout or intercepts clicks.
        const ring = document.createElement('span');
        ring.className = 'museum-click-ring';
        ring.setAttribute('aria-hidden', 'true');
        ring.style.left = `${e.clientX}px`;
        ring.style.top = `${e.clientY}px`;
        document.body.appendChild(ring);
        const animation = ring.animate([{ transform: 'translate(-50%,-50%) scale(.25)', opacity: .85 }, { transform: 'translate(-50%,-50%) scale(2.4)', opacity: 0 }], { duration: 430, easing: 'cubic-bezier(.16,.7,.25,1)' });
        animation.onfinish = animation.oncancel = () => ring.remove();
    };
    root.addEventListener('pointermove', move, { passive: true });
    root.addEventListener('pointerout', leave, { passive: true });
    root.addEventListener('click', click);
    window.addEventListener('scroll', reset, { passive: true });
    window.addEventListener('blur', reset);
    fine.addEventListener?.('change', reset);
    reduced.addEventListener?.('change', reset);
    return () => { reset(); root.removeEventListener('pointermove', move); root.removeEventListener('pointerout', leave); root.removeEventListener('click', click); window.removeEventListener('scroll', reset); window.removeEventListener('blur', reset); fine.removeEventListener?.('change', reset); reduced.removeEventListener?.('change', reset); };
}

});
