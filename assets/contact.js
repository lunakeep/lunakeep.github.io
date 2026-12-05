/* Contact form handler for Web3Forms (swappable later to Cloudflare Workers). */
(() => {
    'use strict';

    // Web3Forms public Access Key for Luna Keep Support
    const WEB3FORMS_ACCESS_KEY = 'a2604d6a-e217-43a8-9372-0898409611ab';
    const ENDPOINT = 'https://api.web3forms.com/submit';
    const FALLBACK_EMAIL = 'thecodingwombats@gmail.com';

    const COPY = {
        en: {
            sending: 'Sending…',
            idle: 'Send message',
            success: 'Thanks for reaching out. Your message has been sent and we will reply to your email soon.',
            invalid: 'Please fill in your name, a valid email address, and your message.',
            unconfigured: 'The contact form is not activated yet. Please email us directly at ',
            failed: 'We could not send your message right now. Please try again later or email us directly at '
        },
        'zh-Hant': {
            sending: '傳送中…',
            idle: '送出訊息',
            success: '已收到你的訊息，我們會盡快透過電子郵件回覆。',
            invalid: '請完整填寫姓名、有效的電子郵件與訊息內容。',
            unconfigured: '聯絡表單尚未完成啟用，請暫時直接來信至 ',
            failed: '目前無法送出訊息，請稍後再試，或直接來信至 '
        }
    };

    function getLocale() {
        return document.documentElement.lang === 'zh-Hant' ? 'zh-Hant' : 'en';
    }

    function setStatus(el, type, message, includeEmail) {
        el.textContent = '';
        el.className = 'contact-status';
        if (type) el.classList.add(`is-${type}`);
        if (!message) {
            el.hidden = true;
            return;
        }
        el.appendChild(document.createTextNode(message));
        if (includeEmail) {
            const link = document.createElement('a');
            link.href = `mailto:${FALLBACK_EMAIL}`;
            link.textContent = FALLBACK_EMAIL;
            el.appendChild(link);
            el.appendChild(document.createTextNode(getLocale() === 'zh-Hant' ? '。' : '.'));
        }
        el.hidden = false;
    }

    function init() {
        const form = document.getElementById('contact-form');
        const statusEl = document.getElementById('contact-status');
        if (!form || !statusEl) return;

        const submitBtn = form.querySelector('button[type="submit"]');
        const copy = COPY[getLocale()];

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            setStatus(statusEl, '', '', false);

            if (!form.checkValidity()) {
                form.reportValidity();
                setStatus(statusEl, 'error', copy.invalid, false);
                return;
            }

            const accessKey = (form.dataset.accessKey || WEB3FORMS_ACCESS_KEY || '').trim();
            if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
                setStatus(statusEl, 'error', copy.unconfigured, true);
                return;
            }

            const formData = new FormData(form);
            const name = String(formData.get('name') || '').trim();
            const email = String(formData.get('email') || '').trim();
            const message = String(formData.get('message') || '').trim();
            const botcheck = Boolean(formData.get('botcheck'));

            if (!name || !email || !message) {
                setStatus(statusEl, 'error', copy.invalid, false);
                return;
            }

            const payload = {
                access_key: accessKey,
                subject: `Luna Keep Support: ${name}`,
                from_name: 'Luna Keep Website',
                name,
                email,
                replyto: email,
                message,
                botcheck
            };

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = copy.sending;
            }

            try {
                const response = await fetch(ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json'
                    },
                    body: JSON.stringify(payload)
                });
                const result = await response.json().catch(() => null);
                if (response.ok && result && result.success) {
                    form.reset();
                    setStatus(statusEl, 'success', copy.success, false);
                } else {
                    setStatus(statusEl, 'error', copy.failed, true);
                }
            } catch (_) {
                setStatus(statusEl, 'error', copy.failed, true);
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = copy.idle;
                }
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
