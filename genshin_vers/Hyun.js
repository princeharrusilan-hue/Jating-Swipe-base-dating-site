const burgerMenu = document.getElementById('burgerMenu');
const navLinks = document.getElementById('navLinks');
const modal = document.getElementById('login-popup');
const loginBtn = document.getElementById('login-link');
const closeBtn = document.querySelector('.close');
const loginForm = document.getElementById('loginForm');
const createAccountBtn = document.getElementById('create-account');
const registerModal = document.getElementById('register-popup');
const registerForm = document.getElementById('registerForm');
const showLoginBtn = document.getElementById('show-login');
const passwordInput = document.getElementById('reg-password');
const passwordStrength = document.querySelector('.password-strength');

burgerMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

loginBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
});

function closeAllModals() {
    modal.style.display = 'none';
    registerModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

closeBtn.addEventListener('click', closeAllModals);
registerModal.querySelector('.close').addEventListener('click', closeAllModals);

window.addEventListener('click', (e) => {
    if (e.target === modal || e.target === registerModal) {
        closeAllModals();
    }
});

createAccountBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    registerModal.style.display = 'flex';
});

showLoginBtn.addEventListener('click', () => {
    registerModal.style.display = 'none';
    modal.style.display = 'flex';
});

if (passwordInput) {
    passwordInput.addEventListener('input', () => {
        const password = passwordInput.value;
        let strength = 0;
        
        if (password.length >= 6) strength += 1;
        if (password.length >= 8) strength += 1;
        if (/[A-Z]/.test(password)) strength += 1;
        if (/[0-9]/.test(password)) strength += 1;
        if (/[^A-Za-z0-9]/.test(password)) strength += 1;
        
        const colors = ['#ff4757', '#ffa502', '#eccc68', '#7bed9f', '#2ed573'];
        passwordStrength.style.width = `${strength * 20}%`;
        passwordStrength.style.background = colors[strength - 1] || '#57606f';
    });
}

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(loginForm);
    const data = Object.fromEntries(formData);
    
    try {
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Logging in...';
        
        const response = await fetch('api/login.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            showAlert('Login successful!', 'success');
            setTimeout(() => {
                closeAllModals();
                window.location.href = 'Hyunhomepage.html';
            }, 1000);
        } else {
            throw new Error(result.message || 'Login failed');
        }
    } catch (error) {
        showAlert(error.message || 'Login failed. Please try again.', 'error');
        console.error('Login error:', error);
    } finally {
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
});

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;
    const age = document.getElementById('reg-age').value;
    
    try {
        const submitBtn = registerForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Registering...';
        
        const response = await fetch('api/Register.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password, age })
        });
        
        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.message || 'Registration failed');
        }
        
        showAlert('Registration successful! You can now login.', 'success');
        
        setTimeout(() => {
            registerModal.style.display = 'none';
            modal.style.display = 'flex';
            registerForm.reset();
            passwordStrength.style.width = '0';
        }, 1500);
        
    } catch (error) {
        showAlert(error.message || 'Registration failed. Please try again.', 'error');
        console.error('Registration error:', error);
    } finally {
        const submitBtn = registerForm.querySelector('button[type="submit"]');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Register';
    }
});

document.querySelectorAll('.like-btn').forEach(button => {
    button.addEventListener('click', function() {
        this.innerHTML = '<i class="fas fa-heart"></i>';
        this.style.backgroundColor = '#2ed573';
        
        setTimeout(() => {
            this.innerHTML = '<i class="far fa-heart"></i>';
            this.style.backgroundColor = '';
        }, 1000);
    });
});

function showAlert(message, type) {
    document.querySelectorAll('.alert').forEach(el => el.remove());
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    const activeForm = modal.style.display === 'flex' ? loginForm : registerForm;
    activeForm.insertBefore(alert, activeForm.firstChild);
    
    setTimeout(() => {
        alert.remove();
    }, 5000);
}

if (passwordStrength) {
    passwordStrength.style.width = '0';
}