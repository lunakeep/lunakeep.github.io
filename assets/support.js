// Reveal a linked answer without replacing native disclosure controls.
(() => {
    const url = new URL(window.location.href);
    if (document.documentElement.dataset.page === 'support' && ['#health-access', '#health-access-title'].includes(url.hash)) {
        url.pathname = document.documentElement.lang === 'zh-Hant' ? '/zh/support/health-access/' : '/support/health-access/';
        window.location.replace(url.href);
        return;
    }
    function revealLinkedAnswer() {
        if (!window.location.hash) return;
        let id;
        try { id = decodeURIComponent(window.location.hash.slice(1)); } catch (_) { return; }
        const target = document.getElementById(id);
        if (!target) return;
        for (let parent = target; parent; parent = parent.parentElement) {
            if (parent instanceof HTMLDetailsElement) parent.open = true;
        }
        requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', revealLinkedAnswer);
    } else {
        revealLinkedAnswer();
    }
    window.addEventListener('hashchange', revealLinkedAnswer);
})();
