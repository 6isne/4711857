// js/carrinho.js
function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.getElementById('cart-items-list');
    const emptyDiv = document.getElementById('empty-cart');
    const subtotalSpan = document.getElementById('subtotal');
    const totalSpan = document.getElementById('total');

    if (!cart.length) {
        if (emptyDiv) emptyDiv.style.display = 'block';
        if (container) container.innerHTML = '';
        if (subtotalSpan) subtotalSpan.innerText = 'R$ 0,00';
        if (totalSpan) totalSpan.innerText = 'R$ 5,90';
        return;
    }
    if (emptyDiv) emptyDiv.style.display = 'none';

    let subtotal = 0;
    container.innerHTML = cart.map((item, idx) => {
        const qty = item.quantity || 1;
        const itemTotal = item.price * qty;
        subtotal += itemTotal;
        return `
        <div class="cart-item" data-idx="${idx}">
        <div><strong>${item.name}</strong><br><span>R$ ${item.price.toFixed(2)}</span></div>
        <div class="cart-qty">
        <button class="qty-dec" data-idx="${idx}">-</button>
        <span>${qty}</span>
        <button class="qty-inc" data-idx="${idx}">+</button>
        </div>
        <div>R$ ${itemTotal.toFixed(2)}</div>
        <button class="remove-item" data-idx="${idx}">🗑️</button>
        </div>
        `;
    }).join('');
    const total = subtotal + 5.9;
    subtotalSpan.innerText = `R$ ${subtotal.toFixed(2)}`;
    totalSpan.innerText = `R$ ${total.toFixed(2)}`;

    attachCartEvents();
}

function attachCartEvents() {
    document.querySelectorAll('.qty-inc').forEach(btn => {
        btn.onclick = () => updateQuantity(parseInt(btn.dataset.idx), 1);
    });
    document.querySelectorAll('.qty-dec').forEach(btn => {
        btn.onclick = () => updateQuantity(parseInt(btn.dataset.idx), -1);
    });
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.onclick = () => removeItem(parseInt(btn.dataset.idx));
    });
}

function updateQuantity(index, delta) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index]) {
        const newQty = (cart[index].quantity || 1) + delta;
        if (newQty <= 0) cart.splice(index, 1);
        else cart[index].quantity = newQty;
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        renderHeader(); // atualiza badge
    }
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    renderHeader();
}

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    document.getElementById('clear-cart')?.addEventListener('click', () => {
        if (confirm('Esvaziar carrinho?')) {
            localStorage.removeItem('cart');
            renderCart();
            renderHeader();
        }
    });
    document.getElementById('checkout-btn')?.addEventListener('click', () => {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (!cart.length) alert('Carrinho vazio!');
        else window.location.href = 'pagamento.html';
    });
});
