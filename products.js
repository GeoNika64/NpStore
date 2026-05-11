const productsContainer = document.getElementById('products-container');
const modal = document.getElementById('product-modal');
const closeBtn = document.querySelector('.close-btn');

async function loadProducts() {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    const products = await response.json();

    productsContainer.innerHTML = '';

    products.forEach(product => {
      const div = document.createElement('div');
      div.className = 'product-maindiv';
      div.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p class="price">$${product.price}</p>
        <button class="cart-button see-more-btn" data-id="${product.id}">See More</button>
      `;
      productsContainer.appendChild(div);
    });

    document.querySelectorAll('.see-more-btn').forEach(btn => {
      btn.addEventListener('click', () => showProductModal(btn.dataset.id));
    });

  } catch (error) {
    console.error('Error:', error);
    productsContainer.innerHTML = `<p style="color: red; text-align: center; grid-column: 1/-1;">Failed to load products.</p>`;
  }
}

async function showProductModal(id) {
  try {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    const product = await response.json();

    document.getElementById('modal-image').src = product.image;
    document.getElementById('modal-title').textContent = product.title;
    document.getElementById('modal-category').textContent = product.category.toUpperCase();
    document.getElementById('modal-description').textContent = product.description;
    document.getElementById('modal-price').innerHTML = `Price: <strong>$${product.price}</strong>`;

    modal.style.display = "flex";
  } catch (error) {
    console.error('Error:', error);
  }
}

// Close Modal
closeBtn.addEventListener('click', () => modal.style.display = "none");
window.addEventListener('click', (e) => {
  if (e.target === modal) modal.style.display = "none";
});

loadProducts();