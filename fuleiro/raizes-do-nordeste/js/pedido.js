// js/pedido.js
let orderInterval;
function loadOrder() {
    const orderId = new URLSearchParams(window.location.search).get('id');
    if (!orderId) { document.getElementById('order-details').innerHTML = '<p>Pedido não encontrado.</p>'; return; }
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    let order = orders.find(o => o.id === orderId);
    if (!order) { document.getElementById('order-details').innerHTML = '<p>Pedido não localizado.</p>'; return; }

    function updateUI() {
        document.getElementById('order-id').innerText = order.id;
        document.getElementById('order-items').innerHTML = order.items.map(i => `${i.name} (x${i.quantity})`).join(', ');
        document.getElementById('order-total').innerText = `R$ ${order.total.toFixed(2)}`;
        document.getElementById('order-status').innerText = getStatusText(order.status);
        highlightStatus(order.status);
    }

    function getStatusText(status) {
        const map = { 'recebido': '📋 Recebido', 'preparo': '👨‍🍳 Em preparo', 'pronto': '✅ Pronto', 'entregue': '🚚 Entregue' };
        return map[status] || status;
    }

    function highlightStatus(current) {
        document.querySelectorAll('.status-step').forEach(step => {
            step.classList.remove('active');
            if (step.dataset.status === current) step.classList.add('active');
        });
    }

    function simulateStatusUpdate() {
        const flow = ['recebido', 'preparo', 'pronto', 'entregue'];
        let idx = flow.indexOf(order.status);
        if (idx < flow.length - 1) {
            order.status = flow[idx + 1];
            const ordersUp = JSON.parse(localStorage.getItem('orders')) || [];
            const idxOrder = ordersUp.findIndex(o => o.id === order.id);
            if (idxOrder !== -1) ordersUp[idxOrder].status = order.status;
            localStorage.setItem('orders', JSON.stringify(ordersUp));
            updateUI();
        } else {
            clearInterval(orderInterval);
        }
    }

    updateUI();
    if (orderInterval) clearInterval(orderInterval);
    orderInterval = setInterval(simulateStatusUpdate, 8000);
}

document.addEventListener('DOMContentLoaded', loadOrder);
