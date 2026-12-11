/* Beta sign-up form handler (Web3Forms). Self-contained: used only by /beta/ and /zh/beta/. */
(() => {
    'use strict';

    const WEB3FORMS_ACCESS_KEY = 'a2604d6a-e217-43a8-9372-0898409611ab';
    const ENDPOINT = 'https://api.web3forms.com/submit';
    const FALLBACK_EMAIL = 'thecodingwombats@gmail.com';

    const COPY = {
        en: {
            sending: 'Sending…',
            idle: 'Apply to join the beta',
            success: 'Thank you! Your application is in. When a spot opens, we will send a TestFlight invitation to your email.',
            invalid: 'Please enter a valid email address, confirm your iPhone runs iOS 26 or later, and agree to receive the beta invitation.',
            failed: 'We could not send your application right now. Please try again later or email us at '
        },
        'zh-Hant': {
            sending: '傳送中…',
            idle: '申請加入測試版',
            success: '謝謝你！我們已收到申請，名額開放時會把 TestFlight 邀請寄到你的信箱。',
            invalid: '請填寫有效的電子郵件，確認 iPhone 已更新到 iOS 26 以上，並勾選同意接收測試邀請。',
            failed: '目前無法送出申請，請稍後再試，或來信至 '
        }
    };

    const locale = document.documentElement.lang === 'zh-Hant' ? 'zh-Hant' : 'en';
    const copy = COPY[locale];

    function setStatus(el, type, message, includeEmail) {
        el.textContent = '';
        el.className = 'beta-status';
        if (!message) {
            el.hidden = true;
            return;
        }
        if (type) el.classList.add(`is-${type}`);
        el.appendChild(document.createTextNode(message));
        if (includeEmail) {
            const link = document.createElement('a');
            link.href = `mailto:${FALLBACK_EMAIL}`;
            link.textContent = FALLBACK_EMAIL;
            el.appendChild(link);
            el.appendChild(document.createTextNode(locale === 'zh-Hant' ? '。' : '.'));
        }
        el.hidden = false;
    }

    // Answers are sent with the English label in each field's data-label, so every
    // email reads the same whichever language the visitor used.
    function buildPayload(form, formData) {
        const email = String(formData.get('email') || '').trim();
        if (!email) return null;
        const payload = {
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `Luna Keep Beta Request: ${email}`,
            from_name: 'Luna Keep Beta Sign-up',
            email,
            replyto: email,
            page_language: locale
        };
        const seen = new Set(['email']);
        form.querySelectorAll('[name][data-label]').forEach(field => {
            if (seen.has(field.name)) return;
            seen.add(field.name);
            const values = formData.getAll(field.name).map(value => String(value).trim()).filter(Boolean);
            if (field.hasAttribute('data-consent')) {
                payload[field.dataset.label] = values.length ? 'Yes' : 'No';
            } else {
                payload[field.dataset.label] = values.join(', ') || '-';
            }
        });
        payload.botcheck = Boolean(formData.get('botcheck'));
        return payload;
    }

    async function submit(form, statusEl, submitBtn) {
        setStatus(statusEl, '', '', false);

        if (!form.checkValidity()) {
            form.reportValidity();
            setStatus(statusEl, 'error', copy.invalid, false);
            return;
        }

        const payload = buildPayload(form, new FormData(form));
        if (!payload) {
            setStatus(statusEl, 'error', copy.invalid, false);
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = copy.sending;
        try {
            const response = await fetch(ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify(payload)
            });
            const result = await response.json().catch(() => null);
            if (response.ok && result && result.success) {
                form.reset();
                setStatus(statusEl, 'success', copy.success, false);
            } else {
                if (result && result.message) console.warn('Beta sign-up failed:', response.status, result.message);
                setStatus(statusEl, 'error', copy.failed, true);
            }
        } catch (error) {
            console.warn('Beta sign-up failed:', error);
            setStatus(statusEl, 'error', copy.failed, true);
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = copy.idle;
            statusEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
    }

    function init() {
        const form = document.getElementById('beta-form');
        if (!form) return;
        const statusEl = document.getElementById('beta-status');
        const submitBtn = form.querySelector('button[type="submit"]');
        form.addEventListener('submit', event => {
            event.preventDefault();
            submit(form, statusEl, submitBtn);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
