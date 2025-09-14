// JavaScript para el modal de acceso rápido
class AccessModal {
  constructor() {
    this.modal = null;
    this.init();
  }

  // Inicializar el modal
  init() {
    this.createModal();
    this.bindEvents();
  }

  // Crear el HTML del modal
  createModal() {
    // Verificar si el modal ya existe
    if (document.getElementById('accessModal')) {
      return;
    }

    const modalHTML = `
      <div id="accessModal" class="access-modal">
        <div class="access-modal-content">
          <div class="access-modal-header">
            <h3>Acceso a tu Cuenta</h3>
            <span class="access-modal-close">&times;</span>
          </div>
          <div class="access-modal-body">
            <div class="access-options">
              <a href="register.html" class="access-option register">
                <i class="fa fa-user-plus"></i>
                <div class="access-option-text">
                  <h4>Registrarse</h4>
                  <p>Crear una nueva cuenta</p>
                </div>
              </a>
              <a href="login.html" class="access-option login">
                <i class="fa fa-sign-in-alt"></i>
                <div class="access-option-text">
                  <h4>Iniciar Sesión</h4>
                  <p>Acceder con tu cuenta</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    `;

    // Agregar el modal al body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    this.modal = document.getElementById('accessModal');
  }

  // Vincular eventos
  bindEvents() {
    if (!this.modal) return;

    // Cerrar modal al hacer clic en la X
    const closeBtn = this.modal.querySelector('.access-modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.close());
    }

    // Cerrar modal al hacer clic fuera del contenido
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) {
        this.close();
      }
    });

    // Cerrar modal con tecla Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.classList.contains('show')) {
        this.close();
      }
    });
  }

  // Mostrar modal
  show() {
    if (this.modal) {
      this.modal.classList.add('show');
      document.body.style.overflow = 'hidden'; // Prevenir scroll del body
    }
  }

  // Cerrar modal
  close() {
    if (this.modal) {
      this.modal.classList.remove('show');
      document.body.style.overflow = ''; // Restaurar scroll del body
    }
  }

  // Verificar si el modal está abierto
  isOpen() {
    return this.modal && this.modal.classList.contains('show');
  }
}

// Clase para el botón flotante de acceso
class FloatingAccessButton {
  constructor() {
    this.button = null;
    this.accessModal = null;
    this.init();
  }

  // Inicializar el botón flotante
  init() {
    this.createButton();
    this.bindEvents();
    this.accessModal = new AccessModal();
  }

  // Crear el botón flotante
  createButton() {
    // Verificar si el botón ya existe
    if (document.getElementById('floatingAccessBtn')) {
      return;
    }

    const buttonHTML = `
      <button id="floatingAccessBtn" class="floating-access-btn" title="Acceso Rápido">
        <i class="fa fa-user"></i>
      </button>
    `;

    document.body.insertAdjacentHTML('beforeend', buttonHTML);
    this.button = document.getElementById('floatingAccessBtn');
  }

  // Vincular eventos
  bindEvents() {
    if (this.button) {
      this.button.addEventListener('click', () => {
        if (this.accessModal) {
          this.accessModal.show();
        }
      });
    }
  }

  // Mostrar/ocultar botón
  toggle(show) {
    if (this.button) {
      this.button.style.display = show ? 'flex' : 'none';
    }
  }
}

// Clase para enlaces de acceso en el footer
class FooterAccessLinks {
  constructor() {
    this.init();
  }

  // Inicializar enlaces del footer
  init() {
    this.addFooterLinks();
  }

  // Agregar enlaces de acceso al footer
  addFooterLinks() {
    // Buscar el footer existente
    const footer = document.querySelector('footer') || document.querySelector('.ftco-footer');
    
    if (footer) {
      // Verificar si ya existen los enlaces
      if (footer.querySelector('.footer-access-links')) {
        return;
      }

      const footerLinksHTML = `
        <div class="footer-access-links">
          <h5>¿No tienes cuenta?</h5>
          <div class="access-links">
            <a href="register.html">
              <i class="fa fa-user-plus"></i>
              Registrarse
            </a>
            <a href="login.html">
              <i class="fa fa-sign-in-alt"></i>
              Iniciar Sesión
            </a>
          </div>
        </div>
      `;

      footer.insertAdjacentHTML('beforeend', footerLinksHTML);
    }
  }
}

// Inicializar cuando el DOM esté listo
let accessModal, floatingButton, footerLinks;

document.addEventListener('DOMContentLoaded', function() {
  // Solo inicializar si el usuario no está logueado
  const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
  
  if (!isLoggedIn) {
    accessModal = new AccessModal();
    floatingButton = new FloatingAccessButton();
    footerLinks = new FooterAccessLinks();
  }
});

// Función global para mostrar el modal de acceso
function showAccessModal() {
  if (accessModal) {
    accessModal.show();
  } else {
    accessModal = new AccessModal();
    accessModal.show();
  }
}

// Función global para ocultar el botón flotante cuando el usuario se loguea
function hideFloatingButton() {
  if (floatingButton) {
    floatingButton.toggle(false);
  }
}

// Función global para mostrar el botón flotante cuando el usuario se desloguea
function showFloatingButton() {
  if (floatingButton) {
    floatingButton.toggle(true);
  } else {
    floatingButton = new FloatingAccessButton();
  }
}

// Escuchar cambios en el estado de login
window.addEventListener('storage', function(e) {
  if (e.key === 'userLoggedIn') {
    const isLoggedIn = e.newValue === 'true';
    
    if (isLoggedIn) {
      hideFloatingButton();
    } else {
      showFloatingButton();
    }
  }
});

// También escuchar cambios en el mismo tab
function checkLoginStatus() {
  const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
  
  if (isLoggedIn) {
    hideFloatingButton();
  } else {
    showFloatingButton();
  }
}

// Verificar estado cada 2 segundos
setInterval(checkLoginStatus, 2000);
