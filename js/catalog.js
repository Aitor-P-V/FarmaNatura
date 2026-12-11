/* ==========================================================================
   MÓDULO DE CATÁLOGO, BUSCADOR DINÁMICO Y CESTA (js/catalog.js)
   ========================================================================== */

const PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Sérum Hidratante HydraPlus 30ml',
    category: 'dermocosmetica',
    categoryLabel: 'Dermocosmética',
    offer: '-23% Oferta',
    price: 18.90,
    description: 'Concentrado con Ácido Hialurónico puro al 2% para hidratación intensa y elasticidad facial.'
  },
  {
    id: 'prod-2',
    name: 'Fotoprotector Fluido SPF 50+ 50ml',
    category: 'dermocosmetica',
    categoryLabel: 'Dermocosmética',
    offer: '-25% Top Ventas',
    price: 15.75,
    description: 'Protección solar facial de amplio espectro UVA/UVB con Niacinamida y textura toque seco.'
  },
  {
    id: 'prod-3',
    name: 'Gel Dermoprotector Avena 750ml',
    category: 'higiene',
    categoryLabel: 'Higiene',
    offer: '-23% Formato Ahorro',
    price: 9.95,
    description: 'Higiene diaria sin jabón con extracto de avena coloidal para pieles secas o reactivas.'
  },
  {
    id: 'prod-4',
    name: 'Bálsamo Reparador Pediátrico 100ml',
    category: 'infantil',
    categoryLabel: 'Infantil',
    offer: '-20% Oferta',
    price: 11.35,
    description: 'Cuidado calmante con Pantenol al 5% y Óxido de Zinc para proteger la piel delicada del bebé.'
  },
  {
    id: 'prod-5',
    name: 'Complejo Magnesio + Vitamina B6 (60 comp.)',
    category: 'bienestar',
    categoryLabel: 'Bienestar',
    offer: '-20% Oferta',
    price: 13.40,
    description: 'Complemento alimenticio que contribuye al descanso muscular y a reducir el cansancio diario.'
  },
  {
    id: 'prod-6',
    name: 'Agua Micelar Suave Calmante 400ml',
    category: 'higiene',
    categoryLabel: 'Higiene',
    offer: 'Novedad',
    price: 12.50,
    description: 'Limpieza facial sin aclarado que respeta la barrera cutánea y desmaquilla con suavidad.'
  }
];

let activeCategory = 'todos';
let searchQuery = '';
let cart = [];

// Referencias al DOM
const productGrid = document.getElementById('product-grid');
const resultsCounter = document.getElementById('results-counter');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');
const cartItemsList = document.getElementById('cart-items');
const cartCountSpan = document.getElementById('cart-count');
const cartTotalStrong = document.getElementById('cart-total');
const clearCartBtn = document.getElementById('clear-cart-btn');

/**
 * Formatea un número a moneda española (€)
 */
function formatPrice(amount) {
  return amount.toFixed(2).replace('.', ',') + ' €';
}

/**
 * Filtra y renderiza dinámicamente las tarjetas de producto en el DOM
 */
function renderProducts() {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === 'todos' || product.category === activeCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery) ||
      product.categoryLabel.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = '';

  if (filteredProducts.length === 0) {
    resultsCounter.textContent = 'No se encontraron productos con ese criterio de búsqueda.';
    const emptyMsg = document.createElement('p');
    emptyMsg.textContent = 'Prueba a limpiar el buscador o seleccionar otra categoría.';
    productGrid.appendChild(emptyMsg);
    return;
  }

  resultsCounter.textContent = `Mostrando ${filteredProducts.length} producto${filteredProducts.length === 1 ? '' : 's'} disponible${filteredProducts.length === 1 ? '' : 's'}`;

  filteredProducts.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'product-card';

    card.innerHTML = `
      <div class="product-meta">
        <span class="product-category">${product.categoryLabel}</span>
        <span class="product-offer">${product.offer}</span>
      </div>
      <h3>${product.name}</h3>
      <p class="product-desc">${product.description}</p>
      <div class="product-footer">
        <span class="product-price">${formatPrice(product.price)}</span>
        <button type="button" class="btn-primary add-to-cart-btn" data-id="${product.id}">
          Añadir
        </button>
      </div>
    `;

    productGrid.appendChild(card);
  });
}

/**
 * Actualiza la vista de la cesta en el panel lateral
 */
function renderCart() {
  cartItemsList.innerHTML = '';

  if (cart.length === 0) {
    const emptyLi = document.createElement('li');
    emptyLi.className = 'cart-empty';
    emptyLi.textContent = 'Aún no has añadido productos.';
    cartItemsList.appendChild(emptyLi);
    cartCountSpan.textContent = '0';
    cartTotalStrong.textContent = '0,00 €';
    return;
  }

  let totalItems = 0;
  let totalAmount = 0;

  cart.forEach((item) => {
    totalItems += item.quantity;
    totalAmount += item.price * item.quantity;

    const li = document.createElement('li');
    li.className = 'cart-item';
    li.innerHTML = `
      <span>${item.name} <strong>(x${item.quantity})</strong></span>
      <button type="button" class="btn-secondary remove-item-btn" data-id="${item.id}" aria-label="Quitar ${item.name}">
        Quitar
      </button>
    `;
    cartItemsList.appendChild(li);
  });

  cartCountSpan.textContent = String(totalItems);
  cartTotalStrong.textContent = formatPrice(totalAmount);
}

/**
 * Añade un producto a la cesta o incrementa su cantidad
 */
function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
}

/**
 * Elimina una unidad o el producto de la cesta
 */
function removeFromCart(productId) {
  const itemIndex = cart.findIndex((item) => item.id === productId);
  if (itemIndex === -1) return;

  if (cart[itemIndex].quantity > 1) {
    cart[itemIndex].quantity -= 1;
  } else {
    cart.splice(itemIndex, 1);
  }

  renderCart();
}

// Eventos de búsqueda y filtrado en tiempo real
if (searchInput) {
  searchInput.addEventListener('input', (event) => {
    searchQuery = event.target.value;
    renderProducts();
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    activeCategory = button.dataset.category;
    renderProducts();
  });
});

// Delegación de eventos para añadir y quitar de la cesta
if (productGrid) {
  productGrid.addEventListener('click', (event) => {
    const addBtn = event.target.closest('.add-to-cart-btn');
    if (addBtn) {
      addToCart(addBtn.dataset.id);
    }
  });
}

if (cartItemsList) {
  cartItemsList.addEventListener('click', (event) => {
    const removeBtn = event.target.closest('.remove-item-btn');
    if (removeBtn) {
      removeFromCart(removeBtn.dataset.id);
    }
  });
}

if (clearCartBtn) {
  clearCartBtn.addEventListener('click', () => {
    cart = [];
    renderCart();
  });
}

// Renderizado inicial al cargar el DOM
renderProducts();
renderCart();