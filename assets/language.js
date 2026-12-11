/* Keep complete static pages usable without JavaScript. Only entry routing needs detection. */
(() => {
    'use strict';
    const preferenceKey = 'lunakeep-language';
    const supported = ['en', 'zh-Hant'];
    const routes = {
        home: { en: '/', 'zh-Hant': '/zh/' },
        privacy: { en: '/privacy/', 'zh-Hant': '/zh/privacy/' },
        support: { en: '/support/', 'zh-Hant': '/zh/support/' },
        'health-access': { en: '/support/health-access/', 'zh-Hant': '/zh/support/health-access/' },
        contact: { en: '/contact/', 'zh-Hant': '/zh/contact/' },
        releases: { en: '/releases/', 'zh-Hant': '/zh/releases/' }
    };
    const page = document.documentElement.dataset.page;
    if (!routes[page]) return;
    const current = document.documentElement.lang === 'zh-Hant' ? 'zh-Hant' : 'en';
    const url = new URL(window.location.href);
    const requested = url.searchParams.get('lang');
    const explicit = supported.includes(requested) ? requested : null;
    let stored = null;
    let canStore = true;
    try {
        stored = localStorage.getItem(preferenceKey);
        if (explicit) localStorage.setItem(preferenceKey, explicit);
    } catch (_) {
        canStore = false;
    }

    function browserLanguage() {
        const languages = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
        for (const language of languages) {
            const parts = language.toLowerCase().split('-');
            if (parts[0] === 'en') return 'en';
            if (parts[0] !== 'zh') continue;
            if (parts.includes('hans')) return 'en';
            if (parts.includes('hant') || parts.some(part => ['tw', 'hk', 'mo'].includes(part))) return 'zh-Hant';
            // Do not assume generic or Simplified Chinese means Traditional Chinese.
            return 'en';
        }
        return 'en';
    }

    const legacyChinese = url.hash === '#zh';
    const preferred = explicit || (legacyChinese ? 'zh-Hant' : null) ||
        (current === 'zh-Hant' ? current : null) ||
        (supported.includes(stored) ? stored : browserLanguage());
    if (preferred !== current || legacyChinese) {
        url.pathname = routes[page][preferred];
        if (legacyChinese) url.hash = '';
        window.location.replace(url.href);
        return;
    }

    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('a[data-language]').forEach(link => {
            const target = new URL(link.href);
            target.search = url.search;
            target.searchParams.set('lang', link.dataset.language);
            target.hash = url.hash;
            link.href = target.href;
        });
        // If storage is blocked, carry an explicit choice through same-language navigation.
        if (explicit && !canStore) {
            document.querySelectorAll('a[href]').forEach(link => {
                if (link.dataset.language) return;
                const target = new URL(link.href);
                if (target.origin === url.origin && Object.values(routes).some(pair => pair[current] === target.pathname)) {
                    target.searchParams.set('lang', current);
                    link.href = target.href;
                }
            });
        }
    });
})();
