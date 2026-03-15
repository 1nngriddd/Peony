'use strict';

document.addEventListener('DOMContentLoaded', function () {

    /* ── DOM refs ─────────────────────────────────────────────────────── */
    const overlay       = document.getElementById('authOverlay');
    const container     = document.querySelector('.auth-container');
    const closeBtn      = document.getElementById('authClose');
    const loginWrap     = document.getElementById('loginForm');
    const registerWrap  = document.getElementById('registerForm');
    const toRegister    = document.getElementById('switchToRegister');
    const toLogin       = document.getElementById('switchToLogin');
    const formLogin     = document.getElementById('formLogin');
    const formRegister  = document.getElementById('formRegister');
    const usuariIcon    = document.querySelector('.usuari');
    const menuAuthLink  = document.getElementById('menuAuthLink');
    const cartIcon      = document.querySelector('.carrito');
    const wishIcon      = document.querySelector('.deseos');
    const preuTot       = document.querySelector('.preu_tot p');

    /* ── State ────────────────────────────────────────────────────────── */
    const isLoggedIn  = localStorage.getItem('isLoggedIn') === 'true';
    const storedName  = localStorage.getItem('userName')  || '';
    const storedEmail = localStorage.getItem('userEmail') || '';

    /* ── Init overlay ─────────────────────────────────────────────────── */
    if (overlay) overlay.classList.add('hidden');

    /* ── Restore remember-me ──────────────────────────────────────────── */
    const remembered = localStorage.getItem('rememberEmail');
    if (remembered) {
        const emailEl = document.getElementById('loginEmail');
        const remEl   = document.getElementById('rememberMe');
        if (emailEl) emailEl.value = remembered;
        if (remEl)   remEl.checked = true;
    }

    /* ── Update user icon on load ─────────────────────────────────────── */
    if (isLoggedIn && usuariIcon) updateUserIcon(storedName || storedEmail);

    /* ── Update cart badge ────────────────────────────────────────────── */
    updateCartBadge();

    /* ── Update menu footer link ──────────────────────────────────────── */
    if (menuAuthLink) {
        if (isLoggedIn) {
            menuAuthLink.textContent = `Hola, ${storedName} · Tancar sessió`;
            menuAuthLink.addEventListener('click', function (e) {
                e.preventDefault();
                logoutUser();
            });
        } else {
            menuAuthLink.addEventListener('click', function (e) {
                e.preventDefault();
                closeSideMenu();
                setTimeout(openOverlay, 350);
            });
        }
    }

    /* ── Open / close overlay ─────────────────────────────────────────── */
    function openOverlay(panel) {
        if (!overlay) return;
        if (panel === 'register') {
            loginWrap?.classList.add('hidden');
            registerWrap?.classList.remove('hidden');
        } else {
            loginWrap?.classList.remove('hidden');
            registerWrap?.classList.add('hidden');
        }
        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        setTimeout(() => overlay.querySelector('input')?.focus(), 300);
    }

    function closeOverlay() {
        if (!overlay) return;
        overlay.classList.add('hidden');
        document.body.style.overflow = '';
        clearAllMsgs();
    }

    /* ── User icon click ──────────────────────────────────────────────── */
    if (usuariIcon) {
        usuariIcon.style.cursor = 'pointer';
        usuariIcon.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            if (isLoggedIn) showUserMenu();
            else openOverlay();
        });
    }

    /* ── Cart icon click ──────────────────────────────────────────────── */
    if (cartIcon) {
        cartIcon.style.cursor = 'pointer';
        cartIcon.addEventListener('click', function (e) {
            e.preventDefault();
            showCartPanel();
        });
    }

    /* ── Wishlist icon click ──────────────────────────────────────────── */
    if (wishIcon) {
        wishIcon.style.cursor = 'pointer';
        wishIcon.addEventListener('click', function (e) {
            e.preventDefault();
            if (!isLoggedIn) { openOverlay(); return; }
            showWishlistPanel();
        });
    }

    /* ── User dropdown ────────────────────────────────────────────────── */
    function showUserMenu() {
        const existing = document.getElementById('userDropdown');
        if (existing) { existing.remove(); return; }

        const wishlist = JSON.parse(localStorage.getItem('peony_wishlist') || '[]');
        const cart     = JSON.parse(localStorage.getItem('peony_cart') || '[]');
        const totalItems = cart.reduce((s, i) => s + i.qty, 0);

        const dd = document.createElement('div');
        dd.id = 'userDropdown';
        dd.innerHTML = `
            <div class="user-dropdown">
                <div class="user-dropdown-header">
                    <strong>${storedName || 'Usuari'}</strong>
                    <span>${storedEmail}</span>
                </div>
                <ul class="user-dropdown-links">
                    <li><a href="#" data-action="cart">🛍 Carret <span class="dd-badge">${totalItems}</span></a></li>
                    <li><a href="#" data-action="wishlist">🤍 Preferits <span class="dd-badge">${wishlist.length}</span></a></li>
                    <li><a href="#">👤 Dades del compte</a></li>
                    <li><a href="#">📦 Les meves comandes</a></li>
                </ul>
                <button class="user-dropdown-logout" id="ddLogout">Tancar sessió</button>
            </div>`;

        document.querySelector('.dreta').appendChild(dd);

        dd.querySelector('[data-action="cart"]')?.addEventListener('click', e => { e.preventDefault(); dd.remove(); showCartPanel(); });
        dd.querySelector('[data-action="wishlist"]')?.addEventListener('click', e => { e.preventDefault(); dd.remove(); showWishlistPanel(); });
        dd.querySelector('#ddLogout')?.addEventListener('click', logoutUser);

        setTimeout(() => {
            document.addEventListener('click', function h(e) {
                if (!dd.contains(e.target) && e.target !== usuariIcon) { dd.remove(); document.removeEventListener('click', h); }
            });
        }, 10);
    }

    /* ── Cart panel ───────────────────────────────────────────────────── */
    function showCartPanel() {
        removePanel('cartPanel');
        const cart = JSON.parse(localStorage.getItem('peony_cart') || '[]');
        const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

        const panel = document.createElement('div');
        panel.id = 'cartPanel';
        panel.className = 'side-panel';
        panel.innerHTML = `
            <div class="side-panel-inner">
                <div class="side-panel-header">
                    <h3>El meu carret</h3>
                    <button class="side-panel-close" onclick="document.getElementById('cartPanel').remove(); document.body.style.overflow=''">
                        <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="currentColor"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>
                    </button>
                </div>
                <div class="side-panel-body">
                    ${cart.length === 0
                        ? '<div class="panel-empty">El carret és buit 🛍</div>'
                        : cart.map((item, i) => `
                            <div class="cart-item">
                                <div class="cart-item-info">
                                    <strong>${item.name}</strong>
                                    <span>Talla: ${item.size?.toUpperCase() || '–'} · Qttat: ${item.qty}</span>
                                </div>
                                <div class="cart-item-right">
                                    <span class="cart-item-price">${(item.price * item.qty).toLocaleString('ca-ES', {minimumFractionDigits:2})}€</span>
                                    <button class="cart-remove" data-index="${i}" title="Eliminar">×</button>
                                </div>
                            </div>`).join('')
                    }
                </div>
                ${cart.length > 0 ? `
                <div class="side-panel-footer">
                    <div class="cart-total">Total: <strong>${total.toLocaleString('ca-ES', {minimumFractionDigits:2})}€</strong></div>
                    <button class="panel-btn-primary">Finalitzar compra</button>
                    <button class="panel-btn-secondary" id="clearCartBtn">Buidar carret</button>
                </div>` : ''}
            </div>`;

        document.body.appendChild(panel);
        document.body.style.overflow = 'hidden';
        setTimeout(() => panel.classList.add('open'), 10);

        panel.querySelectorAll('.cart-remove').forEach(btn => {
            btn.addEventListener('click', function () {
                const cart2 = JSON.parse(localStorage.getItem('peony_cart') || '[]');
                cart2.splice(parseInt(this.dataset.index), 1);
                localStorage.setItem('peony_cart', JSON.stringify(cart2));
                updateCartBadge();
                panel.remove();
                document.body.style.overflow = '';
                showCartPanel();
            });
        });

        panel.querySelector('#clearCartBtn')?.addEventListener('click', () => {
            localStorage.setItem('peony_cart', '[]');
            updateCartBadge();
            panel.remove();
            document.body.style.overflow = '';
            showCartPanel();
        });

        panel.addEventListener('click', e => { if (e.target === panel) { panel.remove(); document.body.style.overflow = ''; } });
    }

    /* ── Wishlist panel ───────────────────────────────────────────────── */
    function showWishlistPanel() {
        removePanel('wishPanel');
        const wishlist = JSON.parse(localStorage.getItem('peony_wishlist') || '[]');

        const panel = document.createElement('div');
        panel.id = 'wishPanel';
        panel.className = 'side-panel';
        panel.innerHTML = `
            <div class="side-panel-inner">
                <div class="side-panel-header">
                    <h3>Els meus preferits</h3>
                    <button class="side-panel-close" onclick="document.getElementById('wishPanel').remove(); document.body.style.overflow=''">
                        <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="currentColor"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>
                    </button>
                </div>
                <div class="side-panel-body">
                    ${wishlist.length === 0
                        ? '<div class="panel-empty">No tens productes guardats 🤍</div>'
                        : wishlist.map((id, i) => `
                            <div class="cart-item">
                                <div class="cart-item-info"><strong>${id.replace(/-/g, ' ')}</strong></div>
                                <button class="cart-remove" data-index="${i}" title="Eliminar">×</button>
                            </div>`).join('')
                    }
                </div>
            </div>`;

        document.body.appendChild(panel);
        document.body.style.overflow = 'hidden';
        setTimeout(() => panel.classList.add('open'), 10);

        panel.querySelectorAll('.cart-remove').forEach(btn => {
            btn.addEventListener('click', function () {
                const w = JSON.parse(localStorage.getItem('peony_wishlist') || '[]');
                w.splice(parseInt(this.dataset.index), 1);
                localStorage.setItem('peony_wishlist', JSON.stringify(w));
                panel.remove();
                document.body.style.overflow = '';
                showWishlistPanel();
            });
        });

        panel.addEventListener('click', e => { if (e.target === panel) { panel.remove(); document.body.style.overflow = ''; } });
    }

    function removePanel(id) {
        document.getElementById(id)?.remove();
    }

    /* ── Form switch ──────────────────────────────────────────────────── */
    function switchForm(showId, hideId) {
        const show = document.getElementById(showId);
        const hide = document.getElementById(hideId);
        if (!show || !hide) return;
        hide.classList.add('hidden');
        setTimeout(() => { show.classList.remove('hidden'); show.querySelector('input')?.focus(); }, 150);
        clearAllMsgs();
    }

    if (toRegister) toRegister.addEventListener('click', e => { e.preventDefault(); switchForm('registerForm', 'loginForm'); });
    if (toLogin)    toLogin.addEventListener('click',    e => { e.preventDefault(); switchForm('loginForm', 'registerForm'); });

    /* ── Close triggers ───────────────────────────────────────────────── */
    closeBtn?.addEventListener('click', e => { e.stopPropagation(); closeOverlay(); });
    overlay?.addEventListener('click', e => { if (e.target === overlay) closeOverlay(); });
    container?.addEventListener('click', e => e.stopPropagation());
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            if (overlay && !overlay.classList.contains('hidden')) closeOverlay();
            document.getElementById('cartPanel')?.remove();
            document.getElementById('wishPanel')?.remove();
            document.body.style.overflow = '';
        }
    });

    /* ── Validation helpers ───────────────────────────────────────────── */
    const emailRE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function isValidEmail(e) { return emailRE.test(e); }

    function showMsg(form, text, type) {
        clearMsg(form);
        const d = document.createElement('div');
        d.className = `form-message ${type}`;
        d.textContent = text;
        form.insertBefore(d, form.firstChild);
    }

    function clearMsg(form)     { form?.querySelector('.form-message')?.remove(); }
    function clearAllMsgs()     { document.querySelectorAll('.form-message').forEach(m => m.remove()); }

    function markError(input) {
        input.classList.add('input-error');
        input.addEventListener('input', () => input.classList.remove('input-error'), { once: true });
    }

    function setLoading(btn, on) {
        btn.disabled    = on;
        btn.dataset.orig = btn.dataset.orig || btn.textContent;
        btn.textContent  = on ? 'Un moment...' : btn.dataset.orig;
    }

    /* ── LOGIN ────────────────────────────────────────────────────────── */
    formLogin?.addEventListener('submit', function (e) {
        e.preventDefault();
        clearMsg(formLogin);

        const emailEl = document.getElementById('loginEmail');
        const passEl  = document.getElementById('loginPassword');
        const remEl   = document.getElementById('rememberMe');
        const btn     = formLogin.querySelector('.auth-btn-primary');

        const email = emailEl.value.trim();
        const pass  = passEl.value;
        let ok = true;

        if (!email || !isValidEmail(email)) { markError(emailEl); ok = false; }
        if (!pass || pass.length < 6)       { markError(passEl);  ok = false; }
        if (!ok) { showMsg(formLogin, 'Comprova els camps marcats.', 'error'); return; }

        const users = JSON.parse(localStorage.getItem('peony_users') || '[]');
        const found = users.find(u => u.email === email && u.password === pass);

        if (!found) {
            showMsg(formLogin, 'Correu o contrasenya incorrectes.', 'error');
            markError(emailEl); markError(passEl);
            return;
        }

        setLoading(btn, true);
        setTimeout(() => {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail',  found.email);
            localStorage.setItem('userName',   found.name);
            if (remEl?.checked) localStorage.setItem('rememberEmail', email);
            else                localStorage.removeItem('rememberEmail');

            showMsg(formLogin, `Benvinguda, ${found.name}! 🌸`, 'success');
            setTimeout(() => { closeOverlay(); location.reload(); }, 900);
        }, 600);
    });

    /* ── REGISTER ─────────────────────────────────────────────────────── */
    formRegister?.addEventListener('submit', function (e) {
        e.preventDefault();
        clearMsg(formRegister);

        const nameEl    = document.getElementById('registerName');
        const emailEl   = document.getElementById('registerEmail');
        const passEl    = document.getElementById('registerPassword');
        const confEl    = document.getElementById('registerConfirmPassword');
        const termsEl   = document.getElementById('acceptTerms');
        const btn       = formRegister.querySelector('.auth-btn-primary');

        const name  = nameEl.value.trim();
        const email = emailEl.value.trim();
        const pass  = passEl.value;
        const conf  = confEl.value;
        let ok = true;

        if (!name)                       { markError(nameEl);  ok = false; }
        if (!email || !isValidEmail(email)) { markError(emailEl); ok = false; }
        if (!pass || pass.length < 6)    { markError(passEl);  ok = false; }
        if (pass !== conf)               { markError(confEl);  ok = false; }
        if (!ok) { showMsg(formRegister, 'Comprova els camps marcats.', 'error'); return; }
        if (!termsEl?.checked) { showMsg(formRegister, "Has d'acceptar els termes i condicions.", 'error'); return; }

        const users = JSON.parse(localStorage.getItem('peony_users') || '[]');
        if (users.find(u => u.email === email)) {
            showMsg(formRegister, 'Aquest correu ja té un compte.', 'error');
            markError(emailEl); return;
        }

        setLoading(btn, true);
        setTimeout(() => {
            users.push({ name, email, password: pass, createdAt: new Date().toISOString() });
            localStorage.setItem('peony_users',   JSON.stringify(users));
            localStorage.setItem('isLoggedIn',    'true');
            localStorage.setItem('userEmail',     email);
            localStorage.setItem('userName',      name);

            showMsg(formRegister, `Compte creat! Benvinguda, ${name}! 🌸`, 'success');
            setTimeout(() => { closeOverlay(); location.reload(); }, 900);
        }, 600);
    });

    /* ── UI helpers ───────────────────────────────────────────────────── */
    function updateUserIcon(name) {
        if (!usuariIcon) return;
        const initials = name.trim().split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 2);
        usuariIcon.innerHTML = `<div class="user-initials" title="Hola, ${name}!">${initials}</div>`;
    }

    function updateCartBadge() {
        const cart  = JSON.parse(localStorage.getItem('peony_cart') || '[]');
        const total = cart.reduce((s, i) => s + i.qty, 0);
        const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

        let badge = document.getElementById('cartBadge');
        if (!badge && cartIcon) {
            badge = document.createElement('span');
            badge.id = 'cartBadge';
            badge.className = 'cart-badge';
            cartIcon.style.position = 'relative';
            cartIcon.appendChild(badge);
        }
        if (badge) {
            badge.textContent = total;
            badge.style.display = total > 0 ? 'flex' : 'none';
        }
        if (preuTot) preuTot.textContent = totalPrice.toLocaleString('ca-ES', { minimumFractionDigits: 2 }) + '€';
    }

    function closeSideMenu() {
        document.getElementById('menuLateral')?.classList.remove('obert');
        document.getElementById('menuOverlay')?.classList.remove('actiu');
        document.body.style.overflow = '';
    }

    /* ── Forgot password ──────────────────────────────────────────────── */
    document.querySelector('.forgot-password')?.addEventListener('click', function (e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail')?.value.trim();
        if (!email || !isValidEmail(email)) {
            showMsg(formLogin, 'Escriu el teu correu per recuperar la contrasenya.', 'error');
            return;
        }
        showMsg(formLogin, `Si ${email} té compte, rebràs un correu aviat.`, 'success');
    });

    /* ── Global logout ────────────────────────────────────────────────── */
    window.logoutUser = function () {
        ['isLoggedIn','userEmail','userName'].forEach(k => localStorage.removeItem(k));
        location.reload();
    };

    /* ── Expose openOverlay for menu.js ──────────────────────────────── */
    window.openAuthOverlay = openOverlay;
});