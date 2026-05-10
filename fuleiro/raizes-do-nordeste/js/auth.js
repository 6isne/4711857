// js/auth.js
document.addEventListener('DOMContentLoaded', () => {
    // Cadastro
    const registerForm = document.getElementById('welcome-register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = registerForm.querySelector('[name="name"]').value.trim();
            const email = registerForm.querySelector('[name="email"]').value.trim();
            const phone = registerForm.querySelector('[name="phone"]')?.value.trim() || '';
            const password = registerForm.querySelector('[name="password"]').value;
            const consent = registerForm.querySelector('[name="consent"]').checked;
            const marketing = registerForm.querySelector('[name="marketing"]')?.checked || false;
            const preferredChannel = registerForm.querySelector('[name="preferredChannel"]')?.value || 'web';

            if (!name || !email || !password) { alert('Preencha todos os campos obrigatórios.'); return; }
            if (!consent) { alert('Você precisa concordar com os termos LGPD.'); return; }

            let users = JSON.parse(localStorage.getItem('users')) || [];
            if (users.find(u => u.email === email)) { alert('E-mail já cadastrado. Faça login.'); return; }

            const newUser = {
                id: Date.now().toString(),
                                      name, email, phone, password,
                                      points: 0,
                                      consentMarketing: marketing,
                                      preferredChannel,
                                      role: 'user',
                                      createdAt: new Date().toISOString()
            };
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));

            const { password: _, ...userWithoutPassword } = newUser;
            localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
            alert('Cadastro realizado com sucesso!');
            window.location.href = 'unidades.html';
        });
    }

    // Login
    const loginForm = document.querySelector('[data-login-form]') || document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = loginForm.querySelector('[name="email"]').value.trim();
            const password = loginForm.querySelector('[name="password"]').value;
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.password === password);
            if (!user) { alert('E-mail ou senha inválidos.'); return; }
            const { password: _, ...userWithoutPassword } = user;
            localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
            localStorage.removeItem('guestMode');
            alert(`Bem-vindo, ${user.name}!`);
            window.location.href = 'unidades.html';
        });
    }

    // Visitante
    const guestBtn = document.getElementById('guest-access');
    if (guestBtn) {
        guestBtn.addEventListener('click', () => {
            localStorage.removeItem('currentUser');
            localStorage.setItem('guestMode', 'true');
            alert('Modo visitante ativado. Você não acumulará pontos.');
            window.location.href = 'unidades.html';
        });
    }

    // Logout (função global)
    window.logoutUser = () => {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('guestMode');
        window.location.href = 'index.html';
    };
});
