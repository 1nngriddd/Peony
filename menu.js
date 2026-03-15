'use strict';

document.addEventListener('DOMContentLoaded', function () {

    const menuIcon    = document.querySelector('.menu-icon');
    const menuLateral = document.getElementById('menuLateral');
    const menuOverlay = document.getElementById('menuOverlay');
    const tancarMenu  = document.getElementById('tancarMenu');
    const menuSearch  = document.querySelector('.menu-buscador');
    const mainSearch  = document.querySelector('.buscador');

    function obrirMenu() {
        if (!menuLateral || !menuOverlay) return;
        menuLateral.classList.add('obert');
        menuOverlay.classList.add('actiu');
        document.body.style.overflow = 'hidden';
        setTimeout(() => menuSearch?.focus(), 350);
    }

    function tancarMenuFunc() {
        if (!menuLateral || !menuOverlay) return;
        menuLateral.classList.remove('obert');
        menuOverlay.classList.remove('actiu');
        document.body.style.overflow = '';
    }

    menuIcon?.addEventListener('click', obrirMenu);
    tancarMenu?.addEventListener('click', tancarMenuFunc);
    menuOverlay?.addEventListener('click', tancarMenuFunc);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menuLateral?.classList.contains('obert')) tancarMenuFunc();
    });

    /* ── Sync search between header and menu ─────────────────────────── */
    function syncSearch(src, dst) {
        src?.addEventListener('input', () => { if (dst) dst.value = src.value; });
    }
    syncSearch(mainSearch, menuSearch);
    syncSearch(menuSearch, mainSearch);

    /* ── Search on Enter ─────────────────────────────────────────────── */
    [mainSearch, menuSearch].forEach(input => {
        input?.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' && this.value.trim()) {
                tancarMenuFunc();
            }
        });
    });

    /* ── Header scroll behaviour ──────────────────────────────────────── */
    const capçalera = document.querySelector('.capçalera');
    let lastScroll  = 0;

    window.addEventListener('scroll', () => {
        const curr = window.scrollY;
        if (!capçalera) return;

        if (curr > 80) {
            capçalera.classList.add('scrolled');
        } else {
            capçalera.classList.remove('scrolled');
        }

        if (curr > lastScroll && curr > 200) {
            capçalera.classList.add('hidden-header');
        } else {
            capçalera.classList.remove('hidden-header');
        }
        lastScroll = curr <= 0 ? 0 : curr;
    }, { passive: true });
});