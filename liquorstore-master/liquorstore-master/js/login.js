// JavaScript para la página de Login
document.addEventListener('DOMContentLoaded', function() {
  // Verificar si ya está logueado
  if (localStorage.getItem('userLoggedIn') === 'true') {
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail === 'admin@mordelon.com') {
      alert('Ya tienes una sesión de administrador activa');
      window.location.href = 'admin.html';
    } else {
      alert('Ya tienes una sesión activa');
      window.location.href = 'index.html';
    }
  }
});

// Validación del formulario de login
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  // Validación básica
  if (!email || !password) {
    alert('Por favor, completa todos los campos');
    return;
  }
  
  // Simulación de login (en un proyecto real, esto sería una llamada al servidor)
  if (email === 'admin@mordelon.com' && password === 'admin123') {
    alert('¡Bienvenido Administrador! Accediendo al panel de administración.');
    // Guardar en localStorage para simular sesión
    localStorage.setItem('userLoggedIn', 'true');
    localStorage.setItem('userEmail', email);
    // Redirigir al panel de administración
    window.location.href = 'admin.html';
  } else if (email === 'usuario@mordelon.com' && password === 'usuario123') {
        alert('¡Bienvenido! Has iniciado sesión correctamente.');
        // Guardar en localStorage para simular sesión
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        // Actualizar menú de usuario
        if (typeof updateUserMenu === 'function') {
          updateUserMenu();
        }
        // Redirigir al inicio
        window.location.href = 'index.html';
  } else {
    alert('Credenciales incorrectas. Prueba con:\n- Admin: admin@mordelon.com / admin123\n- Usuario: usuario@mordelon.com / usuario123');
  }
});

// Función para mostrar modal de recuperar contraseña
function forgotPassword() {
  $('#forgotPasswordModal').modal('show');
}

// Formulario de recuperar contraseña
document.getElementById('forgotPasswordForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('resetEmail').value;
  alert('Se ha enviado un enlace de recuperación a: ' + email);
  $('#forgotPasswordModal').modal('hide');
});
