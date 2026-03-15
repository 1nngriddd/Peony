'use strict';

document.addEventListener('DOMContentLoaded', function () {

    const nlForm    = document.getElementById('nlForm');
    const nlSuccess = document.getElementById('nlSuccess');
    const nlName    = document.getElementById('nlName');
    const nlEmail   = document.getElementById('nlEmail');
    const nlBtn     = document.querySelector('.nl-btn');

    if (!nlForm) return;

    const emailRE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function markError(input) {
        input.classList.add('error');
        input.addEventListener('input', () => input.classList.remove('error'), { once: true });
    }

    function showSuccess(name) {
        nlForm.style.display = 'none';
        document.getElementById('nlGreetName').textContent = name;
        nlSuccess.style.display = 'block';
    }

    /* ── Restore if already subscribed ───────────────────────────────── */
    if (localStorage.getItem('nl_subscribed') === 'true') {
        showSuccess(localStorage.getItem('nl_name') || '');
        return;
    }

    /* ── Pre-fill name if logged in ───────────────────────────────────── */
    const storedName = localStorage.getItem('userName');
    if (storedName && nlName) nlName.value = storedName;

    window.subscribeNl = function () {
        const name  = nlName.value.trim();
        const email = nlEmail.value.trim();
        let valid   = true;

        if (!name)                       { markError(nlName);  valid = false; }
        if (!email || !emailRE.test(email)) { markError(nlEmail); valid = false; }
        if (!valid) return;

        nlBtn.textContent = 'Enviant...';
        nlBtn.disabled    = true;

        setTimeout(() => {
            localStorage.setItem('nl_subscribed', 'true');
            localStorage.setItem('nl_name', name);
            showSuccess(name);
        }, 700);
    };

    [nlName, nlEmail].forEach(input => {
        input.addEventListener('keydown', e => { if (e.key === 'Enter') window.subscribeNl(); });
    });
});