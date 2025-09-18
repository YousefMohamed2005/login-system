
const showLoginBtn = document.getElementById('show-login');
const showRegisterBtn = document.getElementById('show-register');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

showLoginBtn.addEventListener('click', () => {
    showLoginBtn.classList.add('active');
    showRegisterBtn.classList.remove('active');
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
    clearErrors();
});

showRegisterBtn.addEventListener('click', () => {
    showRegisterBtn.classList.add('active');
    showLoginBtn.classList.remove('active');
    registerForm.classList.add('active');
    loginForm.classList.remove('active');
    clearErrors();
});

function clearErrors() {
    document.getElementById('login-error').textContent = '';
    document.getElementById('register-error').textContent = '';
}


function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
}


registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const email = document.getElementById('register-email').value.trim().toLowerCase();
    const password = document.getElementById('register-password').value;
    const passwordConfirm = document.getElementById('register-password-confirm').value;

    if (!isValidEmail(email)) {
        document.getElementById('register-error').textContent = 'Invalid email format.';
        return;
    }

    if (password.length < 6) {
        document.getElementById('register-error').textContent = 'Password must be at least 6 characters.';
        return;
    }

    if (password !== passwordConfirm) {
        document.getElementById('register-error').textContent = 'Passwords do not match.';
        return;
    }


    let users = JSON.parse(localStorage.getItem('users') || '{}');

    if (users[email]) {
        document.getElementById('register-error').textContent = 'Email already registered. Try another.';
        return;
    }


    users[email] = { password };
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration successful! You can now login.');


    showLoginBtn.click();


    registerForm.reset();
});


loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;

    if (!isValidEmail(email)) {
        document.getElementById('login-error').textContent = 'Invalid email format.';
        return;
    }

    let users = JSON.parse(localStorage.getItem('users') || '{}');

    if (!users[email]) {
        document.getElementById('login-error').textContent = 'Email not registered.';
        return;
    }

    if (users[email].password !== password) {
        document.getElementById('login-error').textContent = 'Incorrect password.';
        return;
    }

    localStorage.setItem('loggedInUser ', email);

    window.location.href = 'home.html';
});