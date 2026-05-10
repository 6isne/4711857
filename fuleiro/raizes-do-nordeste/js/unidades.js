// js/unidades.js
const units = [
    { id: 'centro', name: 'Unidade Centro', address: 'Rua das Flores, 123 - Centro' },
{ id: 'aldeota', name: 'Unidade Aldeota', address: 'Av. Dom Luís, 456 - Aldeota' }
];
const container = document.getElementById('units-list');
if (container) {
    container.innerHTML = units.map(u => `
    <div class="unit-card panel">
    <h3>${u.name}</h3>
    <p>${u.address}</p>
    <button class="btn-select-unit" data-id="${u.id}">Selecionar unidade</button>
    </div>
    `).join('');
    document.querySelectorAll('.btn-select-unit').forEach(btn => {
        btn.addEventListener('click', () => {
            localStorage.setItem('selectedUnit', btn.dataset.id);
            window.location.href = 'cardapio.html';
        });
    });
}
