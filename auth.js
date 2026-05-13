// Xử lý form đăng nhập và đăng ký
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Real-time validation
    initRealTimeValidation();
});

function initRealTimeValidation() {
    // Email validation
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('input', function() {
            validateEmail(this);
        });
    });
    
    // Password validation
    const passwordInputs = document.querySelectorAll('input[name="password"]');
    passwordInputs.forEach(input => {
        input.addEventListener('input', function() {
            validatePassword(this);
        });
    });
    
    // Confirm password validation
    const confirmPasswordInput = document.getElementById('confirmPassword');
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', function() {
            validateConfirmPassword(this);
        });
    }
}

function validateEmail(input) {
    const emailError = document.getElementById(input.id + 'Error');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(input.value.trim())) {
        showError(emailError, 'Email không hợp lệ');
        input.style.borderColor = '#ef4444';
        return false;
    } else {
        clearError(emailError);
        input.style.borderColor = '#10b981';
        return true;
    }
}

function validatePassword(input) {
    const passwordError = document.getElementById(input.id + 'Error');
    const minLength = 6;
    
    if (input.value.length < minLength) {
        showError(passwordError, `Mật khẩu phải có ít nhất ${minLength} ký tự`);
        input.style.borderColor = '#ef4444';
        return false;
    } else {
        clearError(passwordError);
        input.style.borderColor = '#10b981';
        return true;
    }
}

function validateConfirmPassword(input) {
    const confirmPasswordError = document.getElementById('confirmPasswordError');
    const passwordInput = document.getElementById('registerPassword');
    
    if (input.value !== passwordInput.value) {
        showError(confirmPasswordError, 'Mật khẩu xác nhận không khớp');
        input.style.borderColor = '#ef4444';
        return false;
    } else {
        clearError(confirmPasswordError);
        input.style.borderColor = '#10b981';
        return true;
    }
}

function showError(errorElement, message) {
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearError(errorElement) {
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    
    let isValid = true;
    
    // Validate email
    if (!validateEmail(emailInput)) isValid = false;
    
    // Validate password
    if (!validatePassword(passwordInput)) isValid = false;
    
    if (isValid) {
        // Simulate login process
        showSuccessMessage('Đăng nhập thành công! Đang chuyển hướng...');
        
        // Store login state (demo)
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', emailInput.value);
        
        // Redirect to home after 1.5s
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const emailInput = document.getElementById('registerEmail');
    const passwordInput = document.getElementById('registerPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    
    let isValid = true;
    
    // Validate all fields
    if (!validateEmail(emailInput)) isValid = false;
    if (!validatePassword(passwordInput)) isValid = false;
    if (!validateConfirmPassword(confirmPasswordInput)) isValid = false;
    
    if (isValid) {
        // Simulate registration process
        showSuccessMessage('Đăng ký thành công! Đang chuyển đến trang đăng nhập...');
        
        // Store user data (demo)
        const user = {
            email: emailInput.value,
            password: passwordInput.value, // In real app, hash this!
            createdAt: new Date().toISOString()
        };
        
        let users = JSON.parse(localStorage.getItem('users')) || [];
        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Redirect to login after 1.5s
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
    }
}

function showSuccessMessage(message) {
    // Create success notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #10b981, #059669);
        color: white;
        padding: 20px 30px;
        border-radius: 12px;
        box-shadow: 0 20px 40px rgba(16, 185, 129, 0.4);
        z-index: 10000;
        transform: translateX(400px);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        font-weight: 500;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
        notification.style.transform = 'translateX(0)';
    });
    
    // Auto remove after 3s
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}