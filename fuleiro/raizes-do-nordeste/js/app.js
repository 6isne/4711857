// js/app.js - HEADER COMPLETO E FUNCIONAL
function renderHeader() {
    const headerEl = document.querySelector('[data-app-header]');
    if (!headerEl) return;

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const guestMode = localStorage.getItem('guestMode') === 'true';

    // Buscar carrinho para badge
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const cartBadge = cartCount > 0 ? `<span class="cart-badge">${cartCount}</span>` : '';

    // Links do menu
    let adminLink = '';
    if (currentUser && currentUser.role === 'admin') {
        adminLink = '<a href="admin.html">📊 Admin</a>';
    }

    // Área do usuário
    let userArea = '';
    if (currentUser) {
        userArea = `
        <div class="user-area">
        <span class="user-name">👤 ${currentUser.name.split(' ')[0]}</span>
        <button id="logout-btn" class="logout-btn">Sair</button>
        </div>
        `;
    } else if (guestMode) {
        userArea = `
        <div class="user-area">
        <span class="user-name">👥 Visitante</span>
        <a href="index.html" class="login-link">Entrar</a>
        </div>
        `;
    } else {
        userArea = `
        <div class="user-area">
        <a href="index.html" class="login-link">🔐 Entrar / Cadastrar</a>
        </div>
        `;
    }

    // HTML do header
    headerEl.innerHTML = `
    <div class="header-container">
    <div class="logo">
    <a href="index.html">🌱 Raízes do Nordeste</a>
    </div>
    <nav class="nav-menu">
    <a href="index.html">🏠 Início</a>
    <a href="unidades.html">📍 Unidades</a>
    <a href="cardapio.html">🍽️ Cardápio</a>
    <a href="carrinho.html">🛒 Carrinho ${cartBadge}</a>
    <a href="fidelidade.html">⭐ Fidelidade</a>
    ${adminLink}
    </nav>
    ${userArea}
    </div>
    `;

    // Evento de logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            localStorage.removeItem('guestMode');
            window.location.href = 'index.html';
        });
    }
}

function renderFooter() {
    const footerEl = document.querySelector('[data-app-footer]');
    if (!footerEl) return;

    footerEl.innerHTML = `
    <footer class="main-footer">
    <div class="footer-content">
    <div class="footer-section">
    <h4>🌱 Raízes do Nordeste</h4>
    <p>Sabores autênticos do Nordeste brasileiro, entregues com carinho e tecnologia.</p>
    </div>
    <div class="footer-section">
    <h4>Contato</h4>
    <p>📞 (85) 99999-9999</p>
    <p>📧 contato@raizesdonordeste.com</p>
    </div>
    <div class="footer-section">
    <h4>LGPD</h4>
    <p>Seus dados estão seguros. Consentimento explícito em todo fluxo.</p>
    </div>
    </div>
    <div class="footer-bottom">
    <p>© 2026 Raízes do Nordeste - Todos os direitos reservados</p>
    </div>
    </footer>
    `;
}

// Atualizar badge do carrinho
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const badge = document.querySelector('.cart-badge');
    if (badge) {
        if (count > 0) {
            badge.textContent = count;
            badge.style.display = 'inline-block';
        } else {
            badge.style.display = 'none';
        }
    }
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
});

// Exportar funções
window.updateCartBadge = updateCartBadge;
