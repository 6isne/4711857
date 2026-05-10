// js/admin.js
document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || user.role !== 'admin') {
        alert('Acesso restrito a administradores.');
        window.location.href = 'index.html';
        return;
    }

    function renderAdmin() {
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        document.getElementById('total-pedidos').innerText = orders.length;
        const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
        document.getElementById('receita-total').innerText = `R$ ${totalRevenue.toFixed(2)}`;

        const tbody = document.getElementById('admin-pedidos-tbody');
        tbody.innerHTML = orders.slice(0, 20).map(order => `
        <tr>
        <td>${order.id}</td>
        <td>${order.userId || 'anon'}</td>
        <td>R$ ${order.total.toFixed(2)}</td>
        <td>
        <select class="order-status" data-id="${order.id}">
        <option value="recebido" ${order.status === 'recebido' ? 'selected' : ''}>Recebido</option>
        <option value="preparo" ${order.status === 'preparo' ? 'selected' : ''}>Em preparo</option>
        <option value="pronto" ${order.status === 'pronto' ? 'selected' : ''}>Pronto</option>
        <option value="entregue" ${order.status === 'entregue' ? 'selected' : ''}>Entregue</option>
        </select>
        </td>
        <td><button class="update-status" data-id="${order.id}">Atualizar</button></td>
        </tr>
        `).join('');

        document.querySelectorAll('.update-status').forEach(btn => {
            btn.addEventListener('click', () => {
                const orderId = btn.dataset.id;
                const select = document.querySelector(`.order-status[data-id="${orderId}"]`);
                const newStatus = select.value;
                let ordersUp = JSON.parse(localStorage.getItem('orders')) || [];
                const idx = ordersUp.findIndex(o => o.id === orderId);
                if (idx !== -1) ordersUp[idx].status = newStatus;
                localStorage.setItem('orders', JSON.stringify(ordersUp));
                renderAdmin();
            });
        });

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const clientesTbody = document.getElementById('admin-clientes-tbody');
        clientesTbody.innerHTML = users.filter(u => u.role !== 'admin').map(u => `
        <tr><td>${u.name}</td><td>${u.email}</td><td>${u.consentMarketing ? '✅ Sim' : '❌ Não'}</td></tr>
        `).join('');
    }

    renderAdmin();
    document.getElementById('export-csv')?.addEventListener('click', () => {
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        let csv = "ID,Cliente,Total,Status,Data\n";
        orders.forEach(o => { csv += `${o.id},${o.userId},${o.total},${o.status},${o.createdAt}\n`; });
        const blob = new Blob([csv], {type: 'text/csv'});
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'pedidos.csv';
        a.click();
    });
});
