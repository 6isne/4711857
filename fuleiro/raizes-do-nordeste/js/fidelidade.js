// js/fidelidade.js
document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const pointsSpan = document.getElementById('user-points');
    if (pointsSpan) {
        if (user) pointsSpan.innerText = user.points || 0;
        else pointsSpan.innerText = '0 (faça login para acumular)';
    }
});
