<?php
$page_title = 'Inici';
include('header.php');
?>

<main>

    <section class="pag_primera" aria-label="Portada">
        <div class="vid-ncolec">
            <video class="video" autoplay muted loop playsinline preload="metadata" aria-hidden="true">
                <source src="Vid/vid_loop_principal.mp4" type="video/mp4">
            </video>
            <div class="n_colecció">
                <h2>couture spring 2025...</h2>
                <a href="#carousels" class="video-cta">Descobrir la col·lecció</a>
            </div>
        </div>
    </section>

    <section class="img_collage" aria-label="Imatges de la col·lecció">
        <div class="imgs_1-2">
            <img class="img1" src="img/brosa.jpg" alt="Body rosa de la col·lecció" loading="lazy">
            <img class="img2" src="img/joyas.jpg" alt="Joies de la col·lecció" loading="lazy">
        </div>
        <div class="imgs_3-4">
            <img class="img3" src="img/vblanco1.jpg" alt="Vestit blanc de la col·lecció" loading="lazy">
            <img class="img4" src="img/vrosa.jpg" alt="Vestit rosa de la col·lecció" loading="lazy">
        </div>
    </section>

    <section class="carousels" id="carousels" aria-label="Col·leccions de productes">

        <div class="carousel1">
            <h2>Blooming Spring</h2>
            <div class="carousel-container-1">
                <button class="prev disabled" onclick="scrollCarousel('c1', -1)" aria-label="Anterior">&#10094;</button>
                <div class="carousel-track-1" role="list">

                    <div class="slide" role="listitem">
                        <a href="prod.php"><img class="producte" src="img/C_debutants/Vestit_flors1/Vestit/vestit1.png" alt="Flower dress" loading="lazy"></a>
                        <div class="caption">Flower dress</div>
                        <span class="preu">3.427,00€</span>
                    </div>
                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_debutants/Vestit_flors1/Sabata/sabata1.png" alt="Flower heel" loading="lazy">
                        <div class="caption">Flower heel</div>
                        <span class="preu">467,00€</span>
                    </div>
                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_debutants/Vestit_flors1/Collar/coll1.png" alt="Flower necklace" loading="lazy">
                        <div class="caption">Flower necklace</div>
                        <span class="preu">2.397,00€</span>
                    </div>
                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_debutants/Vestit_flors1/Pelo/pelo1.png" alt="Flower for hair" loading="lazy">
                        <div class="caption">Flower for hair</div>
                        <span class="preu">57,00€</span>
                    </div>
                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_debutants/Vestit_flors1/Bolso/bolso1.png" alt="Flower bag" loading="lazy">
                        <div class="caption">Flower bag</div>
                        <span class="preu">97,00€</span>
                    </div>
                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_debutants/Vestit_flors1/pendientes/pend1.png" alt="Flower earrings" loading="lazy">
                        <div class="caption">Flower earrings</div>
                        <span class="preu">1.297,00€</span>
                    </div>
                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_debutants/Vestit_blau1/vestit1.png" alt="Sea dress" loading="lazy">
                        <div class="caption">Sea dress</div>
                        <span class="preu">2.097,55€</span>
                    </div>
                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_debutants/Vestit_blau1/sabates1.png" alt="Sea heels" loading="lazy">
                        <div class="caption">Sea heels</div>
                        <span class="preu">197,00€</span>
                    </div>
                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_debutants/Vestit_blau1/joya1.png" alt="Sea gems" loading="lazy">
                        <div class="caption">Sea gems</div>
                        <span class="preu">1.097,00€</span>
                    </div>

                </div>
                <button class="next" onclick="scrollCarousel('c1', 1)" aria-label="Següent">&#10095;</button>
                <button class="veurecolec">Veure col·lecció</button>
            </div>
        </div>

        <div class="carousel2">
            <h2>Night collection</h2>
            <div class="carousel-container-2">
                <button class="prev disabled" onclick="scrollCarousel('c2', -1)" aria-label="Anterior">&#10094;</button>
                <div class="carousel-track-2" role="list">

                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_noche/amarillo2.png" alt="Sunshine dress" loading="lazy">
                        <div class="caption">Sunshine dress</div>
                        <span class="preu">427,00€</span>
                    </div>
                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_noche/verde1.png" alt="Emerald dress" loading="lazy">
                        <div class="caption">Emerald dress</div>
                        <span class="preu">1.027,00€</span>
                    </div>
                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_noche/rosaosc1.png" alt="Ruby dress" loading="lazy">
                        <div class="caption">Ruby dress</div>
                        <span class="preu">3.048,45€</span>
                    </div>
                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_noche/rosa1.png" alt="Pink Sapphire dress" loading="lazy">
                        <div class="caption">Pink Sapphire dress</div>
                        <span class="preu">453,00€</span>
                    </div>
                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_noche/azulosc1.png" alt="Midnight dress" loading="lazy">
                        <div class="caption">Midnight dress</div>
                        <span class="preu">2.132,95€</span>
                    </div>
                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_noche/negro1.png" alt="Onix dress" loading="lazy">
                        <div class="caption">Onix dress</div>
                        <span class="preu">333,25€</span>
                    </div>
                    <div class="slide" role="listitem">
                        <img class="producte" src="img/C_noche/verdeosc1.png" alt="Jade dress" loading="lazy">
                        <div class="caption">Jade dress</div>
                        <span class="preu">231,00€</span>
                    </div>

                </div>
                <button class="next" onclick="scrollCarousel('c2', 1)" aria-label="Següent">&#10095;</button>
                <button class="veurecolec">Veure col·lecció</button>
            </div>
        </div>

    </section>

    <!-- Newsletter -->
    <section class="newsletter-wrap" aria-label="Subscripció al butlletí">
        <div class="nl-left">
            <p class="nl-title">Uneix-te a la comunitat<br>Peony</p>
            <p class="nl-sub">Rep les noves col·leccions, invitacions exclusives a esdeveniments i ofertes per a subscriptores abans que ningú.</p>
        </div>
        <div class="nl-right">
            <div class="nl-form" id="nlForm">
                <input class="nl-input" type="text" placeholder="El teu nom" id="nlName" autocomplete="given-name">
                <input class="nl-input" type="email" placeholder="correu@exemple.com" id="nlEmail" autocomplete="email">
                <button class="nl-btn" onclick="subscribeNl()">Subscriure'm</button>
                <p class="nl-privacy">🌸 Sense spam. Pots donar-te de baixa quan vulguis.</p>
            </div>
            <div class="nl-success" id="nlSuccess" aria-live="polite">
                Gràcies, <span id="nlGreetName"></span>! 🌸<br>
                <span class="nl-success-sub">Et contactarem aviat amb novetats exclusives.</span>
            </div>
        </div>
    </section>

    <!-- Social -->
    <section class="social-wrap" aria-label="Xarxes socials">
        <div class="social-text">
            Segueix-nos
            <span>@peony.boutique · #PeonyStyle</span>
        </div>
        <div class="social-icons">
            <a class="sicon" href="https://instagram.com/peony.boutique" target="_blank" rel="noopener noreferrer" title="Instagram" aria-label="Instagram de Peony">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/>
                    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
                </svg>
            </a>
            <a class="sicon" href="https://pinterest.com/peony" target="_blank" rel="noopener noreferrer" title="Pinterest" aria-label="Pinterest de Peony">
                <svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.22-5.16 1.22-5.16s-.31-.63-.31-1.56c0-1.46.85-2.55 1.9-2.55.9 0 1.33.67 1.33 1.48 0 .9-.58 2.26-.87 3.52-.25 1.05.52 1.9 1.54 1.9 1.84 0 3.08-2.35 3.08-5.13 0-2.12-1.43-3.6-3.47-3.6-2.36 0-3.75 1.77-3.75 3.6 0 .71.27 1.47.61 1.89.07.08.08.15.06.23l-.23.94c-.04.15-.13.18-.3.11-1.13-.53-1.83-2.18-1.83-3.51 0-2.85 2.07-5.47 5.98-5.47 3.14 0 5.57 2.24 5.57 5.22 0 3.11-1.96 5.62-4.68 5.62-.91 0-1.77-.47-2.07-1.03l-.56 2.11c-.2.78-.75 1.75-1.12 2.34.84.26 1.74.4 2.67.4 5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>
            </a>
            <a class="sicon" href="https://tiktok.com/@peony" target="_blank" rel="noopener noreferrer" title="TikTok" aria-label="TikTok de Peony">
                <svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-6.13 6.33 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.01a8.16 8.16 0 0 0 4.78 1.52V7.08a4.85 4.85 0 0 1-1.01-.39z"/></svg>
            </a>
            <a class="sicon" href="https://facebook.com/peony" target="_blank" rel="noopener noreferrer" title="Facebook" aria-label="Facebook de Peony">
                <svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
        </div>
    </section>

</main>

<script src="carousel.js"></script>
<script src="auth.js"></script>
<script src="newsletter.js"></script>

<?php include('footer.php'); ?>