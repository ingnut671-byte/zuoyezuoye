window.__register("/src/App.jsx", function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const DeepSea_jsx_1 = require("./components/DeepSea.jsx");
const SiteHeader_jsx_1 = __importDefault(require("./components/SiteHeader.jsx"));
const HeroSection_jsx_1 = __importDefault(require("./components/HeroSection.jsx"));
const StorySection_jsx_1 = __importDefault(require("./components/StorySection.jsx"));
const KilnSection_jsx_1 = __importDefault(require("./components/KilnSection.jsx"));
const InteractionLab_jsx_1 = __importDefault(require("./components/InteractionLab.jsx"));
const ExhibitTools_jsx_1 = require("./components/ExhibitTools.jsx");
const ArchiveSection_jsx_1 = __importDefault(require("./components/ArchiveSection.jsx"));
const ProcessSection_jsx_1 = __importDefault(require("./components/ProcessSection.jsx"));
const DesignSection_jsx_1 = __importDefault(require("./components/DesignSection.jsx"));
const ExploreHubSection_jsx_1 = __importDefault(require("./components/ExploreHubSection.jsx"));
const ExplorePage_jsx_1 = __importDefault(require("./components/ExplorePage.jsx"));
const SiteFooter_jsx_1 = __importDefault(require("./components/SiteFooter.jsx"));
const DetailModal_jsx_1 = __importDefault(require("./components/DetailModal.jsx"));
const patterns_js_1 = require("./data/patterns.js");
function readPageFromHash() {
    const match = window.location.hash.match(/^#\/(voyage|belitung|kiln|patterns|restoration|renaissance)$/);
    return match ? match[1] : 'home';
}
class App extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { currentPage: readPageFromHash(), activePattern: null, transitioning: false };
        this.previousFocus = null;
        this.observer = null;
        this.transitionTimer = null;
        this.queueScroll = () => { if (this.scrollFrame)
            return; this.scrollFrame = requestAnimationFrame(() => { this.scrollFrame = null; this.scrollEffects(); }); };
        this.scrollEffects = () => { const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight; const progress = document.querySelector('.reading-progress span'); if (progress)
            progress.style.transform = `scaleX(${max > 0 ? Math.max(0, Math.min(1, y / max)) : 0})`; const header = document.getElementById('siteHeader'); if (header)
            header.classList.toggle('scrolled', document.querySelector('.hero-track') ? document.querySelector('.hero-track').getBoundingClientRect().bottom < 90 : y > 80); const hero = document.querySelector('.hero'); if (hero && !matchMedia('(prefers-reduced-motion: reduce)').matches)
            hero.style.setProperty('--hero-drift', `${Math.min((y % 240) * .045, 10)}px`); let current = ''; for (const id of ['story', 'archive', 'process', 'design', 'lab', 'passport']) {
            const node = document.getElementById(id);
            if (node && node.getBoundingClientRect().top < innerHeight * .32)
                current = id;
        } document.querySelectorAll('[data-section]').forEach(a => a.classList.toggle('active', a.dataset.section === current)); let chapter = ''; document.querySelectorAll('[data-chapter]').forEach(a => { const n = document.getElementById(a.dataset.chapter); if (n && n.getBoundingClientRect().top < innerHeight * .4)
            chapter = a.dataset.chapter; }); document.querySelectorAll('[data-chapter]').forEach(a => { a.classList.toggle('chapter-current', a.dataset.chapter === chapter); if (a.dataset.chapter === chapter)
            a.setAttribute('aria-current', 'location');
        else
            a.removeAttribute('aria-current'); }); };
        this.goSection = (id) => { if (this.state.currentPage !== 'home') {
            this.pendingSection = id;
            this.navigate('home');
            return;
        } const node = document.getElementById(id); if (node)
            node.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); };
        this.goDive = () => { if (this.state.currentPage === 'belitung') {
            document.getElementById('deep-sea')?.scrollIntoView({ behavior: 'smooth' });
            return;
        } this.pendingDive = true; this.navigate('belitung'); };
        this.navigate = (page) => {
            if (!page || (page === this.state.currentPage && !this.state.transitioning))
                return;
            clearTimeout(this.transitionTimer);
            const seaTransition = this.state.currentPage === 'belitung' && page === 'restoration' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
            this.setState({ transitioning: true, seaTransition });
            this.transitionTimer = window.setTimeout(() => {
                const hash = page === 'home' ? '#top' : `#/${page}`;
                window.history.pushState({ page }, '', hash);
                this.setState({ currentPage: page, transitioning: false, activePattern: null }, () => {
                    window.scrollTo({ top: 0, behavior: 'instant' });
                    this.observeReveal();
                    if (seaTransition) {
                        clearTimeout(this.seaTimer);
                        this.seaTimer = setTimeout(() => this.setState({ seaTransition: false }), 380);
                    }
                    if (this.pendingDive) {
                        this.pendingDive = false;
                        requestAnimationFrame(() => document.getElementById('deep-sea')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
                    }
                    if (this.pendingSection) {
                        const id = this.pendingSection;
                        this.pendingSection = null;
                        requestAnimationFrame(() => this.goSection(id));
                    }
                });
            }, seaTransition ? 480 : 190);
        };
        this.handlePopState = () => {
            clearTimeout(this.transitionTimer);
            const page = readPageFromHash();
            if (page === this.state.currentPage)
                return;
            this.setState({ transitioning: true });
            this.transitionTimer = window.setTimeout(() => this.setState({ currentPage: page, transitioning: false, activePattern: null }, () => {
                window.scrollTo(0, 0);
                this.observeReveal();
            }), 150);
        };
        this.openPattern = (index) => { this.previousFocus = document.activeElement; this.setState({ activePattern: index }); };
        this.closePattern = () => { this.setState({ activePattern: null }, () => this.previousFocus?.focus?.()); };
    }
    componentDidMount() {
        this.observeReveal();
        this.scrollEffects();
        window.addEventListener('scroll', this.queueScroll, { passive: true });
        window.addEventListener('resize', this.queueScroll);
        window.addEventListener('popstate', this.handlePopState);
        window.addEventListener('hashchange', this.handlePopState);
    }
    componentDidUpdate() { this.observeReveal(); this.queueScroll(); }
    componentWillUnmount() {
        this.observer?.disconnect();
        window.removeEventListener('scroll', this.queueScroll);
        window.removeEventListener('resize', this.queueScroll);
        cancelAnimationFrame(this.scrollFrame);
        window.removeEventListener('popstate', this.handlePopState);
        window.removeEventListener('hashchange', this.handlePopState);
        clearTimeout(this.transitionTimer);
        clearTimeout(this.seaTimer);
    }
    observeReveal() {
        const missing = document.querySelectorAll('.reveal:not(.is-visible):not([data-observing])');
        if (!('IntersectionObserver' in window)) {
            missing.forEach(node => node.classList.add('is-visible'));
            return;
        }
        if (!this.observer) {
            this.observer = new IntersectionObserver((items, observer) => items.forEach(item => {
                if (item.isIntersecting) {
                    item.target.classList.add('is-visible');
                    item.target.removeAttribute('data-observing');
                    observer.unobserve(item.target);
                }
            }), { threshold: 0.08, rootMargin: '0px 0px -22px 0px' });
        }
        missing.forEach(node => { node.setAttribute('data-observing', ''); this.observer.observe(node); });
    }
    render() {
        const { currentPage, activePattern, transitioning, seaTransition } = this.state;
        const isHome = currentPage === 'home';
        return react_1.default.createElement("div", { className: "react-site" },
            react_1.default.createElement("div", { className: "reading-progress", "aria-hidden": "true" },
                react_1.default.createElement("span", null)),
            react_1.default.createElement("a", { className: "skip-link", href: isHome ? "#story" : "#detailTop", onClick: e => { e.preventDefault(); document.getElementById(isHome ? "story" : "detailTop")?.scrollIntoView({ behavior: "auto" }); } }, "\u8DF3\u8F6C\u5230\u6B63\u6587"),
            react_1.default.createElement("div", { key: currentPage, className: `route-shell${transitioning ? ' route-leaving' : ' route-entering'}` },
                react_1.default.createElement(SiteHeader_jsx_1.default, { currentPage: currentPage, onNavigate: this.navigate, onSection: this.goSection }),
                isHome ? react_1.default.createElement("main", { id: "top" },
                    react_1.default.createElement(HeroSection_jsx_1.default, { onNavigate: this.navigate }),
                    react_1.default.createElement(StorySection_jsx_1.default, { onNavigate: this.navigate }),
                    react_1.default.createElement(DeepSea_jsx_1.DiveEntry, { onDive: this.goDive }),
                    react_1.default.createElement(ArchiveSection_jsx_1.default, { onOpen: this.openPattern, onNavigate: this.navigate }),
                    react_1.default.createElement(ProcessSection_jsx_1.default, { onNavigate: this.navigate }),
                    react_1.default.createElement(DesignSection_jsx_1.default, { onNavigate: this.navigate }),
                    react_1.default.createElement(InteractionLab_jsx_1.default, null),
                    react_1.default.createElement(ExhibitTools_jsx_1.Passport, { onNavigate: this.navigate, onDive: this.goDive }),
                    react_1.default.createElement(KilnSection_jsx_1.default, { onNavigate: this.navigate }),
                    react_1.default.createElement(ExploreHubSection_jsx_1.default, { onNavigate: this.navigate })) : react_1.default.createElement(ExplorePage_jsx_1.default, { pageKey: currentPage, onNavigate: this.navigate, onOpenPattern: this.openPattern, onSection: this.goSection }),
                react_1.default.createElement(SiteFooter_jsx_1.default, { onNavigate: this.navigate })),
            seaTransition && react_1.default.createElement("div", { className: `sea-transition ${transitioning ? '' : 'sea-transition-out'}`, "aria-hidden": "true" },
                react_1.default.createElement("img", { src: "./images/puzzle-board.webp", alt: "" }),
                react_1.default.createElement("span", null, "FROM DISCOVERY TO RESTORATION")),
            activePattern === null && react_1.default.createElement(DeepSea_jsx_1.CompassMenu, { onDive: this.goDive, onSection: this.goSection, onNavigate: this.navigate }),
            activePattern !== null && react_1.default.createElement(DetailModal_jsx_1.default, { entry: patterns_js_1.entries[activePattern], index: activePattern, onChange: (nextIndex) => this.setState({ activePattern: nextIndex }), onClose: this.closePattern }));
    }
}
exports.default = App;

});
