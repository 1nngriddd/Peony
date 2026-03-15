'use strict';

document.addEventListener('DOMContentLoaded', function () {

    /* ── Gallery ──────────────────────────────────────────────────────── */
    const IMAGES = [
        'img/C_debutants/Vestit_flors1/Vestit/vestit1.png',
        'img/C_debutants/Vestit_flors1/Vestit/vestit2.png',
    ];

    const PRODUCT = {
        id:    'flower-dress',
        name:  'Flower dress',
        price: 3427.00,
    };

    let currentIdx = 0;

    const mainImg     = document.querySelector('#mainImage img');
    const thumbnails  = document.querySelectorAll('.thumbnail');
    const prevBtn     = document.getElementById('prevImage');
    const nextBtn     = document.getElementById('nextImage');
    const currentSpan = document.querySelector('.current-image');
    const totalSpan   = document.querySelector('.total-images');

    if (totalSpan) totalSpan.textContent = IMAGES.length;
    if (mainImg) mainImg.style.transition = 'opacity 0.2s ease, transform 0.2s ease';

    function goTo(idx) {
        if (idx < 0 || idx >= IMAGES.length) return;
        currentIdx = idx;

        if (mainImg) {
            mainImg.style.opacity   = '0';
            mainImg.style.transform = 'scale(0.97)';
            setTimeout(() => {
                mainImg.src             = IMAGES[idx];
                mainImg.style.opacity   = '1';
                mainImg.style.transform = 'scale(1)';
            }, 180);
        }

        thumbnails.forEach((t, i) => t.classList.toggle('active', i === idx));
        if (currentSpan) currentSpan.textContent = idx + 1;
        if (prevBtn) prevBtn.disabled = idx === 0;
        if (nextBtn) nextBtn.disabled = idx === IMAGES.length - 1;
    }

    prevBtn?.addEventListener('click', () => goTo(currentIdx - 1));
    nextBtn?.addEventListener('click', () => goTo(currentIdx + 1));
    thumbnails.forEach((t, i) => t.addEventListener('click', () => goTo(i)));

    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft')  goTo(currentIdx - 1);
        if (e.key === 'ArrowRight') goTo(currentIdx + 1);
    });

    /* touch swipe */
    let touchX = 0;
    const galleryEl = document.querySelector('.main-image');
    galleryEl?.addEventListener('touchstart', e => { touchX = e.changedTouches[0].screenX; }, { passive: true });
    galleryEl?.addEventListener('touchend',   e => {
        const diff = touchX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 40) goTo(diff > 0 ? currentIdx + 1 : currentIdx - 1);
    });

    goTo(0);

    /* ── Size buttons ─────────────────────────────────────────────────── */
    const sizeBtns = document.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => btn.addEventListener('click', function () {
        sizeBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    }));

    /* ── Quantity controls ────────────────────────────────────────────── */
    const qtyMinus = document.getElementById('qtyMinus');
    const qtyPlus  = document.getElementById('qtyPlus');
    const qtyInput = document.getElementById('quantity');

    function refreshQtyBtns() {
        if (!qtyInput) return;
        const v = parseInt(qtyInput.value);
        if (qtyMinus) qtyMinus.disabled = v <= 1;
        if (qtyPlus)  qtyPlus.disabled  = v >= parseInt(qtyInput.max || 10);
    }

    qtyMinus?.addEventListener('click', () => { if (parseInt(qtyInput.value) > 1) { qtyInput.value--; refreshQtyBtns(); } });
    qtyPlus?.addEventListener('click',  () => { if (parseInt(qtyInput.value) < parseInt(qtyInput.max || 10)) { qtyInput.value++; refreshQtyBtns(); } });
    refreshQtyBtns();

    /* ── Accordion info ───────────────────────────────────────────────── */
    document.querySelectorAll('.info-toggle').forEach(btn => {
        btn.addEventListener('click', function () {
            const content  = document.getElementById(this.dataset.target);
            const isActive = this.classList.contains('active');

            document.querySelectorAll('.info-toggle').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.info-content').forEach(c => c.classList.remove('show'));

            if (!isActive) { this.classList.add('active'); content?.classList.add('show'); }
        });
    });

    /* ── Add to cart ──────────────────────────────────────────────────── */
    const addToCartBtn = document.getElementById('addToCart');
    addToCartBtn?.addEventListener('click', function () {
        const selectedSize = document.querySelector('.size-btn.active')?.dataset.size;

        if (!selectedSize) {
            this.classList.add('btn-shake');
            const orig = this.innerHTML;
            this.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm-40-160h80v-240h-80v240Zm40 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z"/></svg> Selecciona una talla`;
            this.style.backgroundColor = 'var(--rosa3)';
            setTimeout(() => {
                this.innerHTML = orig;
                this.style.backgroundColor = '';
                this.classList.remove('btn-shake');
            }, 2000);
            return;
        }

        const qty  = parseInt(qtyInput?.value || 1);
        const cart = JSON.parse(localStorage.getItem('peony_cart') || '[]');
        const existing = cart.find(i => i.id === PRODUCT.id && i.size === selectedSize);

        if (existing) existing.qty += qty;
        else cart.push({ ...PRODUCT, size: selectedSize, qty });

        localStorage.setItem('peony_cart', JSON.stringify(cart));

        /* update badge via auth.js event */
        window.dispatchEvent(new Event('cartUpdated'));

        const orig = this.innerHTML;
        this.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg> Afegit al carret!`;
        this.style.backgroundColor = 'var(--daurat-fosc)';
        this.disabled = true;
        setTimeout(() => { this.innerHTML = orig; this.style.backgroundColor = ''; this.disabled = false; }, 2200);
    });

    /* ── Add to wishlist ──────────────────────────────────────────────── */
    const addToWishBtn = document.getElementById('addToWishlist');
    addToWishBtn?.addEventListener('click', function () {
        const wish = JSON.parse(localStorage.getItem('peony_wishlist') || '[]');
        const alreadyIn = wish.includes(PRODUCT.id);

        if (!alreadyIn) {
            wish.push(PRODUCT.id);
            localStorage.setItem('peony_wishlist', JSON.stringify(wish));
        }

        const orig = this.innerHTML;
        this.innerHTML = alreadyIn
            ? `<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Z"/></svg> Ja és als teus preferits`
            : `<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg> Afegit als preferits!`;

        this.style.backgroundColor = 'var(--rosa3)';
        this.style.color            = 'var(--blanc)';
        this.disabled = true;
        setTimeout(() => { this.innerHTML = orig; this.style.backgroundColor = ''; this.style.color = ''; this.disabled = false; }, 2200);
    });

    /* ── Listen for cart updates from auth.js ─────────────────────────── */
    window.addEventListener('cartUpdated', () => {
        const cart  = JSON.parse(localStorage.getItem('peony_cart') || '[]');
        const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
        const preuEl = document.querySelector('.preu_tot p');
        if (preuEl) preuEl.textContent = total.toLocaleString('ca-ES', { minimumFractionDigits: 2 }) + '€';

        const badge = document.getElementById('cartBadge');
        const count = cart.reduce((s, i) => s + i.qty, 0);
        if (badge) { badge.textContent = count; badge.style.display = count > 0 ? 'flex' : 'none'; }
    });
});