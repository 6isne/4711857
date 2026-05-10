// js/cardapio.js
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('products-grid');
    if (!container) return;

    const products = window.mockDB.products || [];
    container.innerHTML = products.map(p => `
    <div class="product-card panel">
    <h3>${p.name}</h3>
    <p class="description">${p.description}</p>
    <div class="price">R$ ${p.price.toFixed(2)}</div>
    <div class="product-actions">
    <input type="number" id="qty-${p.id}" value="1" min="1" max="99" class="qty-input">
    <button class="btn-add" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}">🛒 Adicionar</button>
    </div>
    </div>
    `).join('');

    function addToCart(id, name, price, quantity) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existing = cart.find(item => item.id === id);
        if (existing) existing.quantity = (existing.quantity || 1) + quantity;
        else cart.push({ id, name, price, quantity });
        localStorage.setItem('cart', JSON.stringify(cart));
        showToast(`${quantity}x ${name} adicionado!`);
        updateCartCount();
    }

    function showToast(msg) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = msg;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2000);
    }

    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const total = cart.reduce((s, i) => s + (i.quantity || 1), 0);
        const badge = document.querySelector('.cart-badge');
        if (badge) badge.textContent = total > 0 ? total : '';
        else if (total > 0) renderHeader(); // force header refresh
    }

    document.querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const name = btn.dataset.name;
            const price = parseFloat(btn.dataset.price);
            const qty = parseInt(document.getElementById(`qty-${id}`).value) || 1;
            addToCart(id, name, price, qty);
        });
    });
});
