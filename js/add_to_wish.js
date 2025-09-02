const apiBase = "https://api.marikat.uz/api/v1/products/";
const productsList = document.querySelector(".products-list");
const totalPriceEl = document.getElementById("total-price");

async function loadWishlist() {
  try {
    // Load wishlist from localStorage
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    if (wishlist.length === 0) {
      productsList.innerHTML = "<p>Your wishlist is empty.</p>";
      return;
    }

    let totalQuantity = 0;
    let totalPrice = 0;

    productsList.innerHTML = "";

    // Loop through the saved products and fetch their details
    for (let productItem of wishlist) {
      const res = await fetch(`${apiBase}one/${productItem.id}`);
      const data = await res.json();
      const product = data.data;

      const card = document.createElement("div");
      card.classList.add("product-card");
      card.innerHTML = `
        <img src="${product.frontImg}" alt="Product" class="product-image" />
        <div class="product-details">
          <div class="product-info">
            <div class="product-name">${product.name}</div>
            <div class="product-description">${product.details}</div>
          </div>
          <div class="product-actions">
            <button class="delete-button">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4h12M5.333 4V2.667a1.333 1.333 0 011.334-1.334h2.666a1.333 1.333 0 011.334 1.334V4m2 0v9.333a1.333 1.333 0 01-1.334 1.334H4.667a1.333 1.333 0 01-1.334-1.334V4h9.334z"
                  stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <div class="price">${product.price.toFixed(2)}</div>
            <div class="quantity-controls">
              <button class="quantity-button decrease">-</button>
              <span class="quantity">${productItem.quantity}</span>
              <button class="quantity-button increase">+</button>
            </div>
          </div>
        </div>
      `;
      // <img
      //   src="../assets/images/card_price.products.png"
      //   alt="Product"
      //   class="product-image"
      // />;
      productsList.appendChild(card);

      // Attach event listener to delete button
      card.querySelector(".delete-button").addEventListener("click", () => {
        removeProductFromWishlist(productItem.id);
        card.remove();
        updateSummary();
      });

      // Attach event listeners to quantity buttons
      const quantitySpan = card.querySelector(".quantity");
      const decreaseBtn = card.querySelector(".decrease");
      const increaseBtn = card.querySelector(".increase");

      decreaseBtn.addEventListener("click", () => {
        let quantity = parseInt(quantitySpan.textContent);
        if (quantity > 1) {
          quantity--;
          quantitySpan.textContent = quantity;
          updateProductQuantity(productItem.id, quantity);
        }
        updateSummary();
      });

      increaseBtn.addEventListener("click", () => {
        let quantity = parseInt(quantitySpan.textContent);
        quantity++;
        quantitySpan.textContent = quantity;
        updateProductQuantity(productItem.id, quantity);
        updateSummary();
      });

      // Calculate total price and quantity
      totalQuantity += productItem.quantity;
      totalPrice += parseFloat(product.price) * productItem.quantity;
    }

    // Update the summary text and total price
    const productSummary = document.querySelector(".product-summary");
    productSummary.textContent = `Products (${totalQuantity}):`;
    totalPriceEl.textContent = `${totalPrice.toFixed(2)} $`;
  } catch (error) {
    console.error("Error fetching product details:", error);
  }
}

function removeProductFromWishlist(productId) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  wishlist = wishlist.filter((item) => item.id !== productId);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

function updateProductQuantity(productId, quantity) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const productIndex = wishlist.findIndex((item) => item.id === productId);
  if (productIndex !== -1) {
    wishlist[productIndex].quantity = quantity;
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }
}

function updateSummary() {
  const quantities = document.querySelectorAll(".quantity");
  const productPrices = document.querySelectorAll(".price");
  let totalQuantity = 0;
  let totalPrice = 0;

  quantities.forEach((quantity, index) => {
    totalQuantity += parseInt(quantity.textContent);
    totalPrice +=
      parseFloat(productPrices[index].textContent) *
      parseInt(quantity.textContent);
  });

  const productSummary = document.querySelector(".product-summary");
  productSummary.textContent = `Products (${totalQuantity}):`;
  totalPriceEl.textContent = `${totalPrice.toFixed(2)} $`;
}

async function fetchRecommendedProducts() {
  try {
    const response = await fetch(`${apiBase}all`); // Replace with your API endpoint
    const data = await response.json();
    const products = data.data;

    // Select the product grid container
    const productGrid = document.getElementById("product-grid");

    // Loop through the first 3 products (or less if there are not 3)
    products.slice(0, 3).forEach((product) => {
      const productCard = document.createElement("div");
      productCard.classList.add("product-card");

      // Create product image
      const productImage = document.createElement("div");
      productImage.classList.add("product-image");
      const img = document.createElement("img");
      img.src = product.frontImg; // Assuming 'fontImg' is the property for the image URL
      img.alt = product.name;
      productImage.appendChild(img);

      // Create product title
      const productTitle = document.createElement("h3");
      productTitle.classList.add("product-title");
      productTitle.textContent = product.name; // Assuming 'name' is the property for product name

      // Create product description
      const productDescription = document.createElement("p");
      productDescription.classList.add("product-description");
      productDescription.textContent = product.details; // Assuming 'details' is the property for description

      // Create product footer with price and add to cart button
      const productFooter = document.createElement("div");
      productFooter.classList.add("product-footer");

      const productPrice = document.createElement("div");
      productPrice.classList.add("product-price");
      const priceTag = document.createElement("span");
      priceTag.classList.add("price-tag");
      priceTag.textContent = `$${product.price}`; // Assuming 'price' is the property for product price
      productPrice.appendChild(priceTag);

      const addToCartButton = document.createElement("a");
      addToCartButton.href = `../my_websites/buy.html?id=${product.id}`;
      addToCartButton.classList.add("add-to-cart");
      addToCartButton.innerHTML = `
          <svg class="cart-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
        `;

      productFooter.appendChild(productPrice);
      productFooter.appendChild(addToCartButton);

      // Append all elements to the product card
      productCard.appendChild(productImage);
      productCard.appendChild(productTitle);
      productCard.appendChild(productDescription);
      productCard.appendChild(productFooter);

      // Append product card to the grid
      productGrid.appendChild(productCard);
    });
  } catch (error) {
    console.error("Error fetching products:", error);
  }
}

// Call the function to fetch products when the page loads
window.onload = fetchRecommendedProducts;

// Load wishlist on page load
loadWishlist();
