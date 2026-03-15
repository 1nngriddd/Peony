<?php
$page_title = 'Flower dress';
include('header.php');
?>

<main class="producto-main">
    <nav class="breadcrumb" aria-label="Ruta de navegació">
        <ol>
            <li><a href="index.php">Inici</a></li>
            <li><a href="#">Blooming Spring</a></li>
            <li aria-current="page">Flower dress</li>
        </ol>
    </nav>

    <div class="producto-container">

        <!-- Gallery -->
        <div class="product-gallery">
            <div class="main-image-wrapper">
                <div class="main-image" id="mainImage">
                    <img src="img/C_debutants/Vestit_flors1/Vestit/vestit1.png" alt="Flower dress – Vista 1">
                </div>
                <div class="nav-buttons">
                    <button class="nav-btn nav-prev" id="prevImage" aria-label="Imatge anterior">
                        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M560-240 320-480l240-240 56 56-184 184 184 184-56 56Z"/></svg>
                    </button>
                    <button class="nav-btn nav-next" id="nextImage" aria-label="Imatge següent">
                        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/></svg>
                    </button>
                </div>
                <div class="image-indicator" aria-live="polite">
                    <span class="current-image">1</span> / <span class="total-images">2</span>
                </div>
            </div>

            <div class="thumbnails-row" role="list" aria-label="Miniatures del producte">
                <div class="thumbnail active" data-image="1" role="listitem" tabindex="0" aria-label="Vista 1">
                    <img src="img/C_debutants/Vestit_flors1/Vestit/vestit1.png" alt="Vista 1" loading="lazy">
                </div>
                <div class="thumbnail" data-image="2" role="listitem" tabindex="0" aria-label="Vista 2">
                    <img src="img/C_debutants/Vestit_flors1/Vestit/vestit2.png" alt="Vista 2" loading="lazy">
                </div>
            </div>
        </div>

        <!-- Info -->
        <div class="product-info">
            <div class="product-header">
                <p class="product-collection">Blooming Spring</p>
                <h1 class="product-title">Flower dress</h1>
                <p class="product-price" aria-label="Preu: 3.427,00 euros">3.427,00€</p>
            </div>

            <div class="product-options">
                <div class="option-group">
                    <label class="option-label" id="size-label">
                        Talla
                        <a href="#" class="size-guide-link" aria-label="Guia de talles">Guia de talles</a>
                    </label>
                    <div class="size-buttons" role="group" aria-labelledby="size-label">
                        <button class="size-btn" data-size="xxs" aria-pressed="false">XXS</button>
                        <button class="size-btn active" data-size="xs" aria-pressed="true">XS</button>
                        <button class="size-btn" data-size="s" aria-pressed="false">S</button>
                        <button class="size-btn" data-size="m" aria-pressed="false">M</button>
                        <button class="size-btn" data-size="l" aria-pressed="false">L</button>
                    </div>
                </div>

                <div class="option-group">
                    <label class="option-label" for="quantity">Quantitat</label>
                    <div class="quantity-controls">
                        <button class="qty-btn qty-minus" id="qtyMinus" aria-label="Reduir quantitat">−</button>
                        <input type="number" id="quantity" class="qty-input" value="1" min="1" max="10" readonly aria-label="Quantitat">
                        <button class="qty-btn qty-plus" id="qtyPlus" aria-label="Augmentar quantitat">+</button>
                    </div>
                </div>

                <div class="option-group">
                    <button class="info-toggle" data-target="material" aria-expanded="false" aria-controls="material">
                        <span>Material i composició</span>
                        <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg>
                    </button>
                    <div class="info-content" id="material" role="region" aria-labelledby="material-btn">
                        <ul>
                            <li>100% Seda natural</li>
                            <li>Folre de cotó orgànic</li>
                            <li>Adorns de perles sintètiques</li>
                            <li>Flors aplicades a mà</li>
                        </ul>
                    </div>
                </div>

                <div class="option-group">
                    <button class="info-toggle" data-target="cura" aria-expanded="false" aria-controls="cura">
                        <span>Cura del producte</span>
                        <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg>
                    </button>
                    <div class="info-content" id="cura">
                        <ul>
                            <li>Neteja en sec exclusivament</li>
                            <li>No planxar directament sobre adorns</li>
                            <li>Guardar en funda de teixit transpirable</li>
                            <li>Evitar exposició directa al sol</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="action-buttons">
                <button class="btn btn-primary" id="addToCart">
                    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="M280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z"/></svg>
                    Afegir al carret
                </button>
                <button class="btn btn-secondary" id="addToWishlist">
                    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Z"/></svg>
                    Afegir a preferits
                </button>
            </div>

            <div class="product-description">
                <h3>Descripció</h3>
                <p>Vestit elegant de la col·lecció Blooming Spring. Confeccionat amb materials de primera qualitat, aquest disseny combina delicadesa i sofisticació. Perfecte per a ocasions especials i esdeveniments exclusius.</p>
                <p>Cada peça és única, amb flors aplicades artesanalment que converteixen aquest vestit en una autèntica obra d'art portàtil.</p>
            </div>
        </div>

    </div>
</main>

<!-- On trobar -->
<section class="on-trobar" aria-label="Disponibilitat a botigues">
    <div class="on-trobar-inner">
        <h2 class="on-trobar-titol">On trobar aquest producte</h2>
        <p class="on-trobar-sub">Disponible a les nostres botigues i amb enviament a tota Espanya en 48–72h.</p>

        <div class="botigues-grid">
            <div class="botiga-card disponible">
                <div class="botiga-estat"></div>
                <div class="botiga-info"><strong>Peony Barcelona</strong><span>Carrer de Balmes, 21</span></div>
                <span class="botiga-badge">En stock</span>
            </div>
            <div class="botiga-card disponible">
                <div class="botiga-estat"></div>
                <div class="botiga-info"><strong>Peony Girona</strong><span>Carrer de la Força, 10</span></div>
                <span class="botiga-badge">En stock</span>
            </div>
            <div class="botiga-card disponible">
                <div class="botiga-estat"></div>
                <div class="botiga-info"><strong>Peony Madrid</strong><span>Carrer de Serrano, 45</span></div>
                <span class="botiga-badge">En stock</span>
            </div>
            <div class="botiga-card esgotada">
                <div class="botiga-estat"></div>
                <div class="botiga-info"><strong>Peony Oviedo</strong><span>Carrer Uría, 15</span></div>
                <span class="botiga-badge">Esgotat</span>
            </div>
            <div class="botiga-card disponible">
                <div class="botiga-estat"></div>
                <div class="botiga-info"><strong>Peony Vic</strong><span>Carrer de la Riera, 8</span></div>
                <span class="botiga-badge">En stock</span>
            </div>
            <div class="botiga-card disponible">
                <div class="botiga-estat"></div>
                <div class="botiga-info"><strong>Peony Ibiza</strong><span>Carrer de la Santa Creu, 5</span></div>
                <span class="botiga-badge">En stock</span>
            </div>
        </div>

        <div class="enviament-info">
            <div class="enviament-item">
                <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="currentColor"><path d="M240-160q-50 0-85-35t-35-85H40v-440q0-33 23.5-56.5T120-800h560v160h120l120 160v200h-80q0 50-35 85t-85 35q-50 0-85-35t-35-85H360q0 50-35 85t-85 35Zm0-80q17 0 28.5-11.5T280-280q0-17-11.5-28.5T240-320q-17 0-28.5 11.5T200-280q0 17 11.5 28.5T240-240ZM120-360h32q17-18 39-29t49-11q27 0 49 11t39 29h272v-360H120v360Zm600 120q17 0 28.5-11.5T760-280q0-17-11.5-28.5T720-320q-17 0-28.5 11.5T680-280q0 17 11.5 28.5T720-240Zm-40-200h170l-90-120h-80v120Z"/></svg>
                <div><strong>Enviament gratuït</strong><span>A partir de 150€</span></div>
            </div>
            <div class="enviament-item">
                <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="currentColor"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Zm-20 220v-400l160 120-160 280Z"/></svg>
                <div><strong>Entrega 48–72h</strong><span>Tota Espanya</span></div>
            </div>
            <div class="enviament-item">
                <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="currentColor"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>
                <div><strong>Devolucions fàcils</strong><span>30 dies sense preguntes</span></div>
            </div>
        </div>
    </div>
</section>

<script src="auth.js"></script>
<script src="prod.js"></script>

<?php include('footer.php'); ?>