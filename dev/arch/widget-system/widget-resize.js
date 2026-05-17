// ─────────────────────────────────────────────
// WIDGET RESIZE SYSTEM
// ─────────────────────────────────────────────

const WidgetResize = (() => {
    const CONFIGS = [
        {
            query: '(min-width: 576px) and (min-height: 251px)',
            gameW: 130, gameH: 48, divisor: 65,
        },
        {
            query: '(min-width: 576px) and (max-height: 250px)',
            gameW: 130, gameH: 25, divisor: 65,
        },
        {
            query: '(max-width: 575.98px)',
            gameW: 30, gameH: 30, divisor: 15,
        },
    ];

    const doc = document.documentElement;

    function applyConfig(W, H, cfg) {
        const ratio = W / H;
        const gameRatio = cfg.gameW / cfg.gameH;
        const fitByW = ratio < gameRatio;

        const fieldW = fitByW ? W : H * gameRatio;
        const fieldH = fitByW ? W / gameRatio : H;

        doc.style.setProperty('--game-width', `${fieldW}px`);
        doc.style.setProperty('--game-height', `${fieldH}px`);
        doc.style.setProperty('--font-size', `${fieldW / cfg.divisor}px`);
    }

    function resize() {
        const W = window.innerWidth;
        const H = window.innerHeight;

        doc.style.setProperty('--app-height', `${H}px`);

        const cfg = CONFIGS.find(c => window.matchMedia(c.query).matches);
        if (cfg) applyConfig(W, H, cfg);
    }

    function init() {
        resize();
        window.addEventListener('resize', resize, { passive: true });
        window.addEventListener('orientationchange', resize, { passive: true });
        window.addEventListener('pageshow', () => setTimeout(resize, 0));
    }

    return { init, resize };
})();

WidgetResize.init();
