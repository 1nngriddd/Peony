'use strict';

const CAROUSELS = {
    c1: { trackSel: '.carousel-track-1', containerSel: '.carousel-container-1', index: 0 },
    c2: { trackSel: '.carousel-track-2', containerSel: '.carousel-container-2', index: 0 },
};

function getSlidesVisible() {
    if (window.innerWidth <= 480)  return 1;
    if (window.innerWidth <= 768)  return 2;
    if (window.innerWidth <= 1200) return 3;
    return 4;
}

function getSlideWidth(track) {
    const slide = track.querySelector('.slide');
    if (!slide) return 0;
    const style = getComputedStyle(track);
    const gap   = parseFloat(style.gap) || 20;
    return slide.offsetWidth + gap;
}

function updateButtons(container, index, total, visible) {
    const prev = container.querySelector('.prev');
    const next = container.querySelector('.next');
    if (prev) prev.classList.toggle('disabled', index === 0);
    if (next) next.classList.toggle('disabled', index >= total - visible);
}

function scrollCarousel(id, dir) {
    const cfg       = CAROUSELS[id];
    if (!cfg) return;
    const track     = document.querySelector(cfg.trackSel);
    const container = document.querySelector(cfg.containerSel);
    if (!track || !container) return;

    const visible  = getSlidesVisible();
    const total    = track.querySelectorAll('.slide').length;
    const maxIndex = Math.max(0, total - visible);

    cfg.index = Math.max(0, Math.min(cfg.index + dir, maxIndex));
    track.style.transform = `translateX(-${cfg.index * getSlideWidth(track)}px)`;
    updateButtons(container, cfg.index, total, visible);
}

function initSlideAnimations() {
    const slides = document.querySelectorAll('.slide');
    if (!slides.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                const idx   = Array.from(slides).indexOf(entry.target);
                const delay = (idx % getSlidesVisible()) * 80;
                setTimeout(() => entry.target.classList.add('slide-visible'), delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    slides.forEach(slide => observer.observe(slide));
}

function initCarousels() {
    Object.keys(CAROUSELS).forEach(id => {
        const cfg       = CAROUSELS[id];
        const track     = document.querySelector(cfg.trackSel);
        const container = document.querySelector(cfg.containerSel);
        if (!track || !container) return;

        cfg.index = 0;
        track.style.transform = 'translateX(0)';
        const total   = track.querySelectorAll('.slide').length;
        const visible = getSlidesVisible();
        updateButtons(container, 0, total, visible);
    });
    initSlideAnimations();
}

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        Object.keys(CAROUSELS).forEach(id => {
            CAROUSELS[id].index = 0;
            const track = document.querySelector(CAROUSELS[id].trackSel);
            if (track) track.style.transform = 'translateX(0)';
        });
        initCarousels();
    }, 220);
});

document.addEventListener('DOMContentLoaded', initCarousels);

window.scrollCarousel = scrollCarousel;