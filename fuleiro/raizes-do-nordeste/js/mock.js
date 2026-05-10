// js/mock.js
window.mockDB = {
    users: JSON.parse(localStorage.getItem('users')) || [],
    orders: JSON.parse(localStorage.getItem('orders')) || [],
    campaigns: JSON.parse(localStorage.getItem('campaigns')) || [],
    products: [
        { id: 'p1', name: 'Baião de Dois', price: 28.90, description: 'Arroz, feijão verde, queijo coalho e temperos.', unitId: 'centro' },
        { id: 'p2', name: 'Carne de Sol com Macaxeira', price: 45.90, description: 'Carne de sol acebolada com macaxeira.', unitId: 'centro' },
        { id: 'p3', name: 'Moqueca de Peixe', price: 52.90, description: 'Peixe fresco, leite de coco, dendê.', unitId: 'centro' },
        { id: 'p4', name: 'Pastel de Carne do Sol', price: 12.90, description: 'Pastel crocante recheado.', unitId: 'centro' },
        { id: 'p5', name: 'Suco de Caju', price: 7.90, description: 'Natural.', unitId: 'centro' },
        { id: 'p6', name: 'Refrigerante', price: 6.50, description: 'Lata 350ml.', unitId: 'centro' },
        { id: 'p7', name: 'Pudim de Leite', price: 9.90, description: 'Caseiro com calda.', unitId: 'centro' },
        { id: 'p8', name: 'Cartola', price: 14.90, description: 'Manga, queijo coalho e canela.', unitId: 'centro' }
    ]
};

window.saveMock = () => {
    localStorage.setItem('users', JSON.stringify(window.mockDB.users));
    localStorage.setItem('orders', JSON.stringify(window.mockDB.orders));
    localStorage.setItem('campaigns', JSON.stringify(window.mockDB.campaigns));
};
