// Script de inicialización del menú de usuario para todas las páginas
(function() {
  'use strict';
  
  // Función para verificar y actualizar el menú de usuario
  function checkAndUpdateUserMenu() {
    // Verificar si el menú de usuario está disponible
    if (typeof userMenu !== 'undefined' && userMenu) {
      userMenu.updateMenu();
    } else if (typeof updateUserMenu === 'function') {
      updateUserMenu();
    } else {
      // Si no está disponible, intentar inicializarlo
      if (typeof initUserMenu === 'function') {
        initUserMenu();
      }
    }
  }
  
  // Función para mostrar el estado de login en la consola (para debugging)
  function debugLoginStatus() {
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    const userEmail = localStorage.getItem('userEmail');
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    
    console.log('=== Estado de Login ===');
    console.log('Logueado:', isLoggedIn);
    console.log('Email:', userEmail);
    console.log('Datos del usuario:', userData);
    console.log('======================');
  }
  
  // Función para forzar la actualización del menú
  function forceMenuUpdate() {
    console.log('Forzando actualización del menú de usuario...');
    checkAndUpdateUserMenu();
  }
  
  // Ejecutar cuando el DOM esté listo
  document.addEventListener('DOMContentLoaded', function() {
    console.log('Inicializando menú de usuario...');
    checkAndUpdateUserMenu();
    debugLoginStatus();
  });
  
  // Ejecutar cuando la ventana esté completamente cargada
  window.addEventListener('load', function() {
    setTimeout(function() {
      checkAndUpdateUserMenu();
    }, 100);
  });
  
  // Exponer funciones globalmente para debugging
  window.debugLoginStatus = debugLoginStatus;
  window.forceMenuUpdate = forceMenuUpdate;
  window.checkAndUpdateUserMenu = checkAndUpdateUserMenu;
  
  // Escuchar cambios en localStorage (útil para debugging)
  window.addEventListener('storage', function(e) {
    if (e.key === 'userLoggedIn' || e.key === 'userEmail' || e.key === 'userData') {
      console.log('Cambio detectado en localStorage:', e.key);
      setTimeout(checkAndUpdateUserMenu, 100);
    }
  });
  
})();
