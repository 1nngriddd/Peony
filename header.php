<?php
$base_url = "http://localhost/";
$current  = basename($_SERVER['PHP_SELF']);
?>
<!DOCTYPE html>
<html lang="ca">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo isset($page_title) ? htmlspecialchars($page_title).' – Peony' : 'Peony'; ?></title>
    <link rel="stylesheet" href="main.css">
    <link rel="stylesheet" href="auth.css">
    <?php if ($current === 'prod.php'): ?>
    <link rel="stylesheet" href="prod.css">
    <?php endif; ?>
    <link rel="icon" href="icon/logo_daurat.ico" type="image/ico">
</head>
<body>

<header>
    <div class="capçalera">

        <div class="esquerra">
            <button class="menu-icon" aria-label="Obrir menú" aria-expanded="false" aria-controls="menuLateral">
                <svg xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="var(--dauratbot)">
                    <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/>
                </svg>
            </button>
        </div>

        <div class="centre-logo">
            <a href="index.php" class="logo-nom" aria-label="Peony – pàgina principal">
                <img src="icon/logo_daurat.svg" alt="" width="40" height="40">
                <span class="nom_marca">Peony</span>
            </a>
        </div>

        <div class="centre-search">
            <form action="#" class="buscador-form" role="search">
                <input class="buscador" type="search" placeholder="Buscar productes..." autocomplete="off" aria-label="Cercar productes">
                <button type="submit" class="buscador-btn" aria-label="Cercar">
                    <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="18px" fill="var(--rosa4)">
                        <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/>
                    </svg>
                </button>
            </form>
        </div>

        <div class="dreta">
            <div class="dreta2">
                <button class="usuari icon-btn" aria-label="Compte d'usuari">
                    <img src="icon/user_icon.svg" alt="" width="28" height="28">
                </button>
                <button class="carrito icon-btn" aria-label="Carret de compra">
                    <img src="icon/carrito_icon.svg" alt="" width="28" height="28">
                </button>
                <div class="preu_tot" aria-live="polite">
                    <p>0,00€</p>
                </div>
                <button class="deseos icon-btn" aria-label="Llista de desitjos">
                    <img src="icon/heart_icon.svg" alt="" width="28" height="28">
                </button>
            </div>
        </div>

    </div>

    <!-- Menu overlay -->
    <div class="menu-overlay" id="menuOverlay" aria-hidden="true"></div>

    <!-- Side menu -->
    <aside class="menu-lateral" id="menuLateral" role="navigation" aria-label="Menú principal" aria-hidden="true">
        <div class="menu-header">
            <span class="menu-titol">peony</span>
            <button class="tancar-menu" id="tancarMenu" aria-label="Tancar menú">
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="var(--dauratbot)">
                    <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/>
                </svg>
            </button>
        </div>

        <div class="menu-search">
            <input type="search" placeholder="Cerca productes..." class="menu-buscador" aria-label="Cercar productes">
        </div>

        <nav class="menu-nav">
            <div class="menu-seccio">
                <h3 class="menu-subtitol">Nova col·lecció</h3>
                <p class="menu-temporada">Blooming Spring 2025</p>
                <div class="menu-imatge">
                    <img src="img/portada_3_personas.webp" alt="Nova col·lecció Blooming Spring 2025" loading="lazy">
                </div>
            </div>

            <div class="menu-seccio">
                <h3 class="menu-subtitol">Ofertes</h3>
                <p class="menu-temporada">Temporada passada</p>
                <div class="menu-imatge">
                    <img src="img/prod_temp_passada.jpg" alt="Productes en oferta" loading="lazy">
                </div>
            </div>

            <ul class="menu-links">
                <li><a href="#">Roba</a></li>
                <li><a href="#">Joieria</a></li>
                <li><a href="#">Bosses</a></li>
                <li><a href="#">Sabates</a></li>
                <li><a href="#">Ofertes</a></li>
            </ul>
        </nav>

        <div class="menu-footer">
            <a href="#" id="menuAuthLink">Iniciar sessió / Registrar-se</a>
        </div>
    </aside>

    <!-- Auth overlay -->
    <div class="auth-overlay hidden" id="authOverlay" role="dialog" aria-modal="true" aria-label="Iniciar sessió o registrar-se">
        <div class="auth-container">
            <button class="auth-close" id="authClose" aria-label="Tancar">
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor">
                    <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/>
                </svg>
            </button>

            <div class="auth-logo">
                <img src="icon/logo_daurat.svg" alt="Peony" width="60" height="60">
                <h2>Peony</h2>
            </div>

            <!-- Login -->
            <div class="auth-form-wrapper" id="loginForm">
                <h3 class="auth-title">Iniciar sessió</h3>
                <form class="auth-form" id="formLogin" novalidate>
                    <div class="form-group">
                        <label for="loginEmail">Correu electrònic</label>
                        <input type="email" id="loginEmail" name="email" placeholder="exemple@correu.com" autocomplete="email">
                    </div>
                    <div class="form-group">
                        <label for="loginPassword">Contrasenya</label>
                        <div class="input-password-wrap">
                            <input type="password" id="loginPassword" name="password" placeholder="••••••••" autocomplete="current-password">
                            <button type="button" class="toggle-password" aria-label="Mostrar contrasenya" data-target="loginPassword">
                                <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Z"/></svg>
                            </button>
                        </div>
                    </div>
                    <div class="form-options">
                        <label class="checkbox-wrapper">
                            <input type="checkbox" id="rememberMe">
                            <span>Recorda'm</span>
                        </label>
                        <a href="#" class="forgot-password">Has oblidat la contrasenya?</a>
                    </div>
                    <button type="submit" class="auth-btn auth-btn-primary">Entrar</button>
                </form>
                <div class="auth-switch">
                    <p>No tens compte? <a href="#" id="switchToRegister">Registra't</a></p>
                </div>
            </div>

            <!-- Register -->
            <div class="auth-form-wrapper hidden" id="registerForm">
                <h3 class="auth-title">Crear compte</h3>
                <form class="auth-form" id="formRegister" novalidate>
                    <div class="form-group">
                        <label for="registerName">Nom complet</label>
                        <input type="text" id="registerName" name="name" placeholder="Maria Garcia" autocomplete="name">
                    </div>
                    <div class="form-group">
                        <label for="registerEmail">Correu electrònic</label>
                        <input type="email" id="registerEmail" name="email" placeholder="exemple@correu.com" autocomplete="email">
                    </div>
                    <div class="form-group">
                        <label for="registerPassword">Contrasenya <span class="hint">(mínim 6 caràcters)</span></label>
                        <div class="input-password-wrap">
                            <input type="password" id="registerPassword" name="password" placeholder="••••••••" autocomplete="new-password">
                            <button type="button" class="toggle-password" aria-label="Mostrar contrasenya" data-target="registerPassword">
                                <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Z"/></svg>
                            </button>
                        </div>
                        <div class="password-strength" id="passStrength">
                            <div class="strength-bar"></div>
                            <span class="strength-label"></span>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="registerConfirmPassword">Confirmar contrasenya</label>
                        <input type="password" id="registerConfirmPassword" name="confirmPassword" placeholder="••••••••" autocomplete="new-password">
                    </div>
                    <div class="form-options">
                        <label class="checkbox-wrapper">
                            <input type="checkbox" id="acceptTerms">
                            <span>Accepto els <a href="#">termes i condicions</a></span>
                        </label>
                    </div>
                    <button type="submit" class="auth-btn auth-btn-primary">Registrar-se</button>
                </form>
                <div class="auth-switch">
                    <p>Ja tens compte? <a href="#" id="switchToLogin">Inicia sessió</a></p>
                </div>
            </div>

        </div>
    </div>

    <script src="menu.js"></script>
    <script>
    /* Toggle password visibility */
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', function () {
            const input = document.getElementById(this.dataset.target);
            if (!input) return;
            input.type = input.type === 'password' ? 'text' : 'password';
        });
    });

    /* Password strength indicator */
    const passInput   = document.getElementById('registerPassword');
    const strengthBar = document.querySelector('.strength-bar');
    const strengthLbl = document.querySelector('.strength-label');
    const LEVELS = [
        { re: /.{1,5}$/,  label: 'Molt feble',  color: '#e24b4a', w: '20%'  },
        { re: /.{6,7}$/,  label: 'Feble',       color: '#ef9f27', w: '40%'  },
        { re: /.{8,}$/,   label: 'Acceptable',  color: '#f2b6c1', w: '60%'  },
        { re: null,       label: 'Forta',       color: '#6dbf8a', w: '80%'  },
        { re: null,       label: 'Molt forta',  color: '#3a8a57', w: '100%' },
    ];
    passInput?.addEventListener('input', function () {
        const v = this.value;
        if (!v) { strengthBar.style.width='0'; strengthLbl.textContent=''; return; }
        let score = 0;
        if (v.length >= 6)  score++;
        if (v.length >= 10) score++;
        if (/[A-Z]/.test(v)) score++;
        if (/[0-9]/.test(v)) score++;
        if (/[^A-Za-z0-9]/.test(v)) score++;
        const lvl = LEVELS[Math.min(score, LEVELS.length - 1)];
        strengthBar.style.width           = lvl.w;
        strengthBar.style.backgroundColor = lvl.color;
        strengthLbl.textContent           = lvl.label;
    });
    </script>
</header>