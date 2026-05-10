// js/pagamento.js
document.getElementById('payment-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const consent = document.getElementById('lgpd-consent')?.checked;
    if (!consent) { alert('Você deve aceitar os termos LGPD para finalizar.'); return; }

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (!cart.length) { alert('Carrinho vazio'); return; }

    // Agrupar quantidades
    const grouped = [];
    cart.forEach(item => {
        const existing = grouped.find(i => i.id === item.id);
        if (existing) existing.quantity += (item.quantity || 1);
        else grouped.push({ ...item, quantity: item.quantity || 1 });
    });

    const total = grouped.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const order = {
        id: Date.now().toString(),
                                                          items: grouped,
                                                          total,
                                                          status: 'recebido',
                                                          createdAt: new Date().toISOString(),
                                                          userId: user ? user.id : 'guest'
    };

    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.unshift(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Pontos de fidelidade (1 ponto a cada R$10)
    if (user && user.id !== 'guest') {
        let users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            const earned = Math.floor(total / 10);
            users[userIndex].points = (users[userIndex].points || 0) + earned;
            localStorage.setItem('users', JSON.stringify(users));
            user.points = users[userIndex].points;
            localStorage.setItem('currentUser', JSON.stringify(user));
            alert(`🎉 Parabéns! Você ganhou ${earned} pontos de fidelidade.`);
        }
    }

    localStorage.removeItem('cart');
    alert('Pagamento simulado aprovado! Pedido confirmado.');
    window.location.href = `pedido.html?id=${order.id}`;
});
