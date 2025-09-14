// JavaScript para la página de Registro
document.addEventListener('DOMContentLoaded', function() {
  // Verificar si ya está logueado
  if (localStorage.getItem('userLoggedIn') === 'true') {
    alert('Ya tienes una sesión activa');
    window.location.href = 'index.html';
  }
  
  // Configurar validaciones
  setupPasswordValidation();
  setupPasswordConfirmation();
});

// Validación del formulario de registro
document.getElementById('registerForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const terms = document.getElementById('terms').checked;
  
  // Validaciones
  if (!firstName || !lastName || !email || !password || !confirmPassword) {
    alert('Por favor, completa todos los campos obligatorios');
    return;
  }
  
  if (password !== confirmPassword) {
    alert('Las contraseñas no coinciden');
    return;
  }
  
  if (password.length < 6) {
    alert('La contraseña debe tener al menos 6 caracteres');
    return;
  }
  
  if (!terms) {
    alert('Debes aceptar los términos y condiciones');
    return;
  }
  
  // Validación de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Por favor, ingresa un email válido');
    return;
  }
  
  // Simulación de registro exitoso
  alert('¡Registro exitoso! Bienvenido a Mordelon Express, ' + firstName + '.');
  
  // Guardar datos en localStorage (simulación)
  const userData = {
    firstName: firstName,
    lastName: lastName,
    email: email,
    phone: phone,
    address: document.getElementById('address').value,
    registeredAt: new Date().toISOString()
  };
  
  localStorage.setItem('userData', JSON.stringify(userData));
  localStorage.setItem('userLoggedIn', 'true');
  localStorage.setItem('userEmail', email);
  
  // Actualizar menú de usuario
  if (typeof updateUserMenu === 'function') {
    updateUserMenu();
  }
  
  // Redirigir al inicio
  window.location.href = 'index.html';
});

// Configurar validación de fortaleza de contraseña
function setupPasswordValidation() {
  document.getElementById('password').addEventListener('input', function() {
    const password = this.value;
    const strengthDiv = document.getElementById('passwordStrength');
    
    if (password.length === 0) {
      strengthDiv.textContent = '';
      return;
    }
    
    let strength = 0;
    let strengthText = '';
    let strengthClass = '';
    
    if (password.length >= 6) strength++;
    if (password.match(/[a-z]/)) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    
    if (strength < 2) {
      strengthText = 'Débil';
      strengthClass = 'strength-weak';
    } else if (strength < 4) {
      strengthText = 'Media';
      strengthClass = 'strength-medium';
    } else {
      strengthText = 'Fuerte';
      strengthClass = 'strength-strong';
    }
    
    strengthDiv.textContent = 'Fortaleza: ' + strengthText;
    strengthDiv.className = 'password-strength ' + strengthClass;
  });
}

// Configurar validación de confirmación de contraseña
function setupPasswordConfirmation() {
  document.getElementById('confirmPassword').addEventListener('input', function() {
    const password = document.getElementById('password').value;
    const confirmPassword = this.value;
    
    if (confirmPassword && password !== confirmPassword) {
      this.style.borderColor = '#dc3545';
    } else {
      this.style.borderColor = '#e9ecef';
    }
  });
}

// Funciones para mostrar modales
function showTerms() {
  $('#termsModal').modal('show');
}

function showPrivacy() {
  $('#privacyModal').modal('show');
}
