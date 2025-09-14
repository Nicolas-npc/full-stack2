// JavaScript para el mini menú de usuario
class UserMenu {
  constructor() {
    this.isLoggedIn = this.checkLoginStatus();
    this.userData = this.getUserData();
    this.init();
  }

  // Verificar si el usuario está logueado
  checkLoginStatus() {
    return localStorage.getItem('userLoggedIn') === 'true';
  }

  // Obtener datos del usuario
  getUserData() {
    if (this.isLoggedIn) {
      return JSON.parse(localStorage.getItem('userData') || '{}');
    }
    return null;
  }

  // Inicializar el menú
  init() {
    this.createUserMenu();
    this.bindEvents();
  }

  // Crear el HTML del menú de usuario
  createUserMenu() {
    const regDiv = document.querySelector('.reg');
    if (!regDiv) {
      console.warn('No se encontró el elemento .reg para el menú de usuario');
      return;
    }

    // Limpiar contenido anterior
    regDiv.innerHTML = '';

    if (this.isLoggedIn) {
      // Usuario logueado - mostrar menú desplegable
      regDiv.innerHTML = `
        <div class="user-menu">
          <button class="user-menu-toggle" onclick="userMenu.toggleMenu()">
            <i class="fa fa-user-circle"></i>
            <span>${this.getUserDisplayName()}</span>
            <i class="fa fa-chevron-down"></i>
          </button>
          <div class="user-menu-dropdown" id="userMenuDropdown">
            <div class="user-menu-header">
              <h6>${this.getUserDisplayName()}</h6>
              <p>${this.userData?.email || 'Usuario'}</p>
            </div>
            <div class="user-menu-items">
              <a href="profile.html" class="user-menu-item">
                <i class="fa fa-user"></i>
                Mi Perfil
              </a>
              <a href="cart.html" class="user-menu-item">
                <i class="fa fa-shopping-cart"></i>
                Mi Carrito
              </a>
              <a href="#" class="user-menu-item" onclick="userMenu.showOrders()">
                <i class="fa fa-list-alt"></i>
                Mis Pedidos
              </a>
              <a href="#" class="user-menu-item" onclick="userMenu.showSettings()">
                <i class="fa fa-cog"></i>
                Configuración
              </a>
              <button class="user-menu-item logout" onclick="userMenu.logout()">
                <i class="fa fa-sign-out-alt"></i>
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
        <div class="user-menu-overlay" id="userMenuOverlay" onclick="userMenu.closeMenu()"></div>
      `;
    } else {
      // Usuario no logueado - mostrar enlaces de login/registro
      regDiv.innerHTML = `
        <div class="user-menu-guest">
          <a href="register.html" class="btn-register">
            <i class="fa fa-user-plus"></i>
            Registrarse
          </a>
          <a href="login.html" class="btn-login">
            <i class="fa fa-sign-in-alt"></i>
            Iniciar Sesión
          </a>
        </div>
      `;
    }
  }

  // Obtener nombre para mostrar
  getUserDisplayName() {
    if (this.userData) {
      const fullName = `${this.userData.firstName || ''} ${this.userData.lastName || ''}`.trim();
      return fullName || 'Usuario';
    }
    return 'Usuario';
  }

  // Alternar menú desplegable
  toggleMenu() {
    const dropdown = document.getElementById('userMenuDropdown');
    const overlay = document.getElementById('userMenuOverlay');
    
    if (dropdown && overlay) {
      const isOpen = dropdown.classList.contains('show');
      
      if (isOpen) {
        this.closeMenu();
      } else {
        this.openMenu();
      }
    }
  }

  // Abrir menú
  openMenu() {
    const dropdown = document.getElementById('userMenuDropdown');
    const overlay = document.getElementById('userMenuOverlay');
    
    if (dropdown && overlay) {
      dropdown.classList.add('show');
      overlay.classList.add('show');
    }
  }

  // Cerrar menú
  closeMenu() {
    const dropdown = document.getElementById('userMenuDropdown');
    const overlay = document.getElementById('userMenuOverlay');
    
    if (dropdown && overlay) {
      dropdown.classList.remove('show');
      overlay.classList.remove('show');
    }
  }

  // Cerrar sesión
  logout() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
      // Limpiar datos de sesión
      localStorage.removeItem('userLoggedIn');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userData');
      
      // Mostrar mensaje
      alert('Has cerrado sesión correctamente');
      
      // Recargar la página para actualizar el menú
      window.location.reload();
    }
  }

  // Mostrar pedidos (función placeholder)
  showOrders() {
    this.closeMenu();
    if (this.isLoggedIn) {
      // Redirigir a la página de perfil donde están los pedidos
      window.location.href = 'profile.html';
    } else {
      alert('Debes iniciar sesión para ver tus pedidos');
      window.location.href = 'login.html';
    }
  }

  // Mostrar configuración (función placeholder)
  showSettings() {
    this.closeMenu();
    alert('Función de configuración en desarrollo. Por ahora, puedes editar tu perfil desde la página de perfil.');
    window.location.href = 'profile.html';
  }

  // Vincular eventos
  bindEvents() {
    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
      const userMenu = document.querySelector('.user-menu');
      if (userMenu && !userMenu.contains(e.target)) {
        this.closeMenu();
      }
    });

    // Cerrar menú con tecla Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeMenu();
      }
    });
  }

  // Actualizar menú (útil cuando cambia el estado de login)
  updateMenu() {
    this.isLoggedIn = this.checkLoginStatus();
    this.userData = this.getUserData();
    this.createUserMenu();
    this.bindEvents(); // Re-vincular eventos después de actualizar
  }

  // Forzar actualización del menú (útil para debugging)
  forceUpdate() {
    console.log('Forzando actualización del menú de usuario...');
    this.updateMenu();
  }
}

// Inicializar el menú de usuario cuando se carga la página
let userMenu;

// Función para inicializar el menú
function initUserMenu() {
  if (!userMenu) {
    userMenu = new UserMenu();
  } else {
    userMenu.updateMenu();
  }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
  initUserMenu();
});

// También inicializar cuando la ventana esté completamente cargada
window.addEventListener('load', function() {
  // Pequeño delay para asegurar que todo esté cargado
  setTimeout(initUserMenu, 100);
});

// Función global para actualizar el menú desde otras páginas
function updateUserMenu() {
  if (userMenu) {
    userMenu.updateMenu();
  } else {
    initUserMenu();
  }
}

// Función global para forzar actualización (útil para debugging)
function forceUserMenuUpdate() {
  if (userMenu) {
    userMenu.forceUpdate();
  } else {
    initUserMenu();
  }
}
