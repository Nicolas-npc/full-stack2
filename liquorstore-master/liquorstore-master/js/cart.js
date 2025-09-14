// JavaScript para gestión del carrito de compras
class CartManager {
  constructor() {
    this.cart = this.loadCart();
    this.updateCartDisplay();
  }

  // Cargar carrito desde localStorage
  loadCart() {
    const savedCart = localStorage.getItem('mordelonCart');
    return savedCart ? JSON.parse(savedCart) : [];
  }

  // Guardar carrito en localStorage
  saveCart() {
    localStorage.setItem('mordelonCart', JSON.stringify(this.cart));
    this.updateCartDisplay();
  }

  // Agregar producto al carrito
  addToCart(product) {
    const existingItem = this.cart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += product.quantity || 1;
    } else {
      this.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: product.quantity || 1
      });
    }
    
    this.saveCart();
    this.showAddToCartMessage(product.name);
  }

  // Remover producto del carrito
  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveCart();
  }

  // Actualizar cantidad de un producto
  updateQuantity(productId, newQuantity) {
    const item = this.cart.find(item => item.id === productId);
    if (item) {
      if (newQuantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = newQuantity;
        this.saveCart();
      }
    }
  }

  // Obtener total del carrito
  getTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  // Obtener cantidad total de items
  getTotalItems() {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  // Limpiar carrito
  clearCart() {
    this.cart = [];
    this.saveCart();
  }

  // Mostrar mensaje de producto agregado
  showAddToCartMessage(productName) {
    // Crear notificación temporal
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
      <div class="alert alert-success alert-dismissible fade show" role="alert">
        <i class="fa fa-check-circle mr-2"></i>
        <strong>¡Agregado!</strong> ${productName} se agregó al carrito.
        <button type="button" class="close" data-dismiss="alert">
          <span>&times;</span>
        </button>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 3000);
  }

  // Actualizar display del carrito en la navbar
  updateCartDisplay() {
    const cartCount = document.querySelector('.btn-cart small');
    const cartDropdown = document.querySelector('.dropdown-menu');
    
    if (cartCount) {
      cartCount.textContent = this.getTotalItems();
    }
    
    if (cartDropdown) {
      this.updateCartDropdown(cartDropdown);
    }
  }

  // Actualizar dropdown del carrito
  updateCartDropdown(dropdown) {
    if (this.cart.length === 0) {
      dropdown.innerHTML = `
        <div class="dropdown-item text-center">
          <p class="mb-0">Tu carrito está vacío</p>
        </div>
      `;
      return;
    }

    const cartItems = this.cart.slice(0, 3).map(item => `
      <div class="dropdown-item d-flex align-items-start">
        <div class="img" style="background-image: url(${item.image});"></div>
        <div class="text pl-3">
          <h6>${item.name}</h6>
          <p class="mb-0">
            <span class="price">$${item.price.toLocaleString()}</span>
            <span class="quantity ml-3">Cantidad: ${item.quantity}</span>
          </p>
        </div>
      </div>
    `).join('');

    dropdown.innerHTML = cartItems + `
      <a class="dropdown-item text-center btn-link d-block w-100" href="cart.html">
        Ver Todo
        <span class="ion-ios-arrow-round-forward"></span>
      </a>
    `;
  }

  // Renderizar carrito en página del carrito
  renderCartPage() {
    const cartContainer = document.getElementById('cartItems');
    const totalContainer = document.getElementById('cartTotal');
    
    if (!cartContainer) return;

    if (this.cart.length === 0) {
      cartContainer.innerHTML = `
        <div class="col-12 text-center py-5">
          <i class="fa fa-shopping-cart fa-3x text-muted mb-3"></i>
          <h4>Tu carrito está vacío</h4>
          <p class="text-muted">Agrega algunos productos para comenzar tu pedido</p>
          <a href="product.html" class="btn btn-primary">Ver Productos</a>
        </div>
      `;
      return;
    }

    const cartHTML = this.cart.map(item => `
      <div class="cart-item row align-items-center py-3 border-bottom">
        <div class="col-md-2">
          <div class="img" style="background-image: url(${item.image}); height: 80px; background-size: cover; background-position: center; border-radius: 8px;"></div>
        </div>
        <div class="col-md-4">
          <h6 class="mb-1">${item.name}</h6>
          <p class="text-muted mb-0">$${item.price.toLocaleString()}</p>
        </div>
        <div class="col-md-3">
          <div class="quantity-controls d-flex align-items-center">
            <button class="btn btn-sm btn-outline-secondary" onclick="cartManager.updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
            <input type="number" class="form-control mx-2 text-center" value="${item.quantity}" min="1" 
                   onchange="cartManager.updateQuantity('${item.id}', parseInt(this.value))" style="width: 60px;">
            <button class="btn btn-sm btn-outline-secondary" onclick="cartManager.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
          </div>
        </div>
        <div class="col-md-2">
          <h6 class="mb-0">$${(item.price * item.quantity).toLocaleString()}</h6>
        </div>
        <div class="col-md-1">
          <button class="btn btn-sm btn-outline-danger" onclick="cartManager.removeFromCart('${item.id}')">
            <i class="fa fa-trash"></i>
          </button>
        </div>
      </div>
    `).join('');

    cartContainer.innerHTML = cartHTML;

    if (totalContainer) {
      totalContainer.innerHTML = `
        <div class="cart-total">
          <h4>Resumen del Pedido</h4>
          <p class="d-flex justify-content-between">
            <span>Subtotal (${this.getTotalItems()} items):</span>
            <span>$${this.getTotal().toLocaleString()}</span>
          </p>
          <p class="d-flex justify-content-between">
            <span>Envío:</span>
            <span>$5.000</span>
          </p>
          <hr>
          <p class="d-flex justify-content-between total-price">
            <span><strong>Total:</strong></span>
            <span><strong>$${(this.getTotal() + 5000).toLocaleString()}</strong></span>
          </p>
          <a href="checkout.html" class="btn btn-primary btn-block">Proceder al Checkout</a>
        </div>
      `;
    }
  }

  // Renderizar carrito en checkout
  renderCheckoutCart() {
    const checkoutContainer = document.getElementById('checkoutItems');
    const checkoutTotal = document.getElementById('checkoutTotal');
    
    if (!checkoutContainer) return;

    if (this.cart.length === 0) {
      checkoutContainer.innerHTML = `
        <div class="col-12 text-center py-3">
          <p class="text-muted">No hay productos en el carrito</p>
        </div>
      `;
      return;
    }

    const checkoutHTML = this.cart.map(item => `
      <tr>
        <td>${item.name}</td>
        <td>$${item.price.toLocaleString()}</td>
        <td>${item.quantity}</td>
        <td>$${(item.price * item.quantity).toLocaleString()}</td>
      </tr>
    `).join('');

    checkoutContainer.innerHTML = checkoutHTML;

    if (checkoutTotal) {
      checkoutTotal.innerHTML = `
        <div class="cart-total mb-3">
          <h3>Total del Carrito</h3>
          <p class="d-flex">
            <span>Subtotal</span>
            <span>$${this.getTotal().toLocaleString()}</span>
          </p>
          <p class="d-flex">
            <span>Envío</span>
            <span>$5.000</span>
          </p>
          <hr>
          <p class="d-flex total-price">
            <span>Total a Pagar</span>
            <span>$${(this.getTotal() + 5000).toLocaleString()}</span>
          </p>
        </div>
      `;
    }
  }
}

// Inicializar el carrito cuando se carga la página
let cartManager;
document.addEventListener('DOMContentLoaded', function() {
  cartManager = new CartManager();
  
  // Renderizar carrito si estamos en la página del carrito
  if (window.location.pathname.includes('cart.html')) {
    cartManager.renderCartPage();
  }
  
  // Renderizar carrito si estamos en checkout
  if (window.location.pathname.includes('checkout.html')) {
    cartManager.renderCheckoutCart();
  }
});

// Función global para agregar al carrito (llamada desde botones)
function addToCart(productId, productName, productPrice, productImage) {
  if (cartManager) {
    cartManager.addToCart({
      id: productId,
      name: productName,
      price: productPrice,
      image: productImage,
      quantity: 1
    });
  }
}

// Función para limpiar carrito después del pedido
function clearCartAfterOrder() {
  if (cartManager) {
    cartManager.clearCart();
  }
}
