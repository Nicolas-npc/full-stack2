// JavaScript para la página de Perfil
document.addEventListener('DOMContentLoaded', function() {
  // Verificar si el usuario está logueado
  const userLoggedIn = localStorage.getItem('userLoggedIn');
  if (userLoggedIn !== 'true') {
    alert('Debes iniciar sesión para acceder a tu perfil');
    window.location.href = 'login.html';
    return;
  }
  
  loadUserProfile();
  loadUserOrders();
});

function loadUserProfile() {
  const userData = JSON.parse(localStorage.getItem('userData') || '{}');
  const userEmail = localStorage.getItem('userEmail');
  
  // Actualizar información del usuario
  document.getElementById('userName').textContent = `${userData.firstName || ''} ${userData.lastName || ''}`.trim() || 'Usuario';
  document.getElementById('userEmail').textContent = userEmail || 'No disponible';
  
  // Actualizar información del perfil
  document.getElementById('fullName').textContent = `${userData.firstName || ''} ${userData.lastName || ''}`.trim() || 'No disponible';
  document.getElementById('profileEmail').textContent = userEmail || 'No disponible';
  document.getElementById('profilePhone').textContent = userData.phone || 'No disponible';
  document.getElementById('profileAddress').textContent = userData.address || 'No disponible';
  
  // Calcular días como miembro
  if (userData.registeredAt) {
    const registeredDate = new Date(userData.registeredAt);
    const today = new Date();
    const daysDiff = Math.floor((today - registeredDate) / (1000 * 60 * 60 * 24));
    document.getElementById('memberSince').textContent = daysDiff;
    document.getElementById('memberDate').textContent = registeredDate.toLocaleDateString('es-ES');
  }
}

function loadUserOrders() {
  // Simular pedidos del usuario
  const orders = [
    {
      id: 'ORD-001',
      date: '2025-01-15',
      items: ['Completo Italiano', 'Coca Cola'],
      total: 6900,
      status: 'delivered'
    },
    {
      id: 'ORD-002',
      date: '2025-01-10',
      items: ['Churrasco Italiano', 'Papas Fritas'],
      total: 14400,
      status: 'delivered'
    },
    {
      id: 'ORD-003',
      date: '2025-01-08',
      items: ['Hamburguesa Clásica', 'Bebida'],
      total: 8500,
      status: 'pending'
    }
  ];
  
  // Actualizar estadísticas
  const totalOrders = orders.length;
  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);
  
  document.getElementById('totalOrders').textContent = totalOrders;
  document.getElementById('totalSpent').textContent = '$' + totalSpent.toLocaleString();
  
  // Mostrar pedidos recientes (máximo 3)
  const recentOrders = orders.slice(0, 3);
  const recentOrdersContainer = document.getElementById('recentOrders');
  recentOrdersContainer.innerHTML = recentOrders.map(order => createOrderHTML(order)).join('');
  
  // Mostrar todos los pedidos
  const allOrdersContainer = document.getElementById('allOrders');
  allOrdersContainer.innerHTML = orders.map(order => createOrderHTML(order)).join('');
}

function createOrderHTML(order) {
  const statusClass = {
    'delivered': 'status-delivered',
    'pending': 'status-pending',
    'cancelled': 'status-cancelled'
  };
  
  const statusText = {
    'delivered': 'Entregado',
    'pending': 'Pendiente',
    'cancelled': 'Cancelado'
  };
  
  return `
    <div class="order-item">
      <div class="d-flex justify-content-between align-items-start">
        <div>
          <h5>Pedido #${order.id}</h5>
          <p class="mb-1"><strong>Fecha:</strong> ${new Date(order.date).toLocaleDateString('es-ES')}</p>
          <p class="mb-1"><strong>Items:</strong> ${order.items.join(', ')}</p>
          <p class="mb-0"><strong>Total:</strong> $${order.total.toLocaleString()}</p>
        </div>
        <div>
          <span class="order-status ${statusClass[order.status]}">${statusText[order.status]}</span>
        </div>
      </div>
    </div>
  `;
}

function editProfile() {
  alert('Función de edición de perfil en desarrollo. Por ahora, puedes actualizar tu información desde el registro.');
}

function logout() {
  localStorage.removeItem('userLoggedIn');
  localStorage.removeItem('userEmail');
  localStorage.removeItem('userData');
  alert('Has cerrado sesión correctamente');
  window.location.href = 'index.html';
}
