const apiBase = "https://api.marikat.uz/api/v1/";
const productGrid = document.getElementById("productGrid");
const sidebarList = document.getElementById("sidebarList");
const searchContainer = document.getElementById("searchContainer");
const searchInput = document.getElementById("searchInput");
const showMoreBtn = document.querySelector(".show-more");

let allProducts = [];
let showingAll = false;

// Load categories and bind filter events
async function loadItems() {
  try {
    const response = await fetch(`${apiBase}category/all`);
    if (!response.ok) throw new Error("Failed to fetch items");

    const data = await response.json();

    // Add "Back to all"
    sidebarList.innerHTML = `<li class="back-link">Back to all</li>`;

    data.data.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item.name;
      li.dataset.id = item.id;
      li.classList.add("category-item");
      sidebarList.appendChild(li);
    });

    sidebarList.addEventListener("click", (e) => {
      if (e.target.classList.contains("back-link")) {
        showingAll = false;
        renderProducts(allProducts);
      } else if (e.target.classList.contains("category-item")) {
        const categoryId = e.target.dataset.id;
        const filtered = allProducts.filter((p) => p.categoryId == categoryId);
        showingAll = false;
        renderProducts(filtered);
      }
    });
  } catch (error) {
    console.error("Error loading categories:", error);
  }
}

// Fetch all products
async function fetchProducts() {
  try {
    const response = await fetch(`${apiBase}products/all`);
    if (!response.ok) throw new Error("Failed to fetch products");

    const result = await response.json();
    allProducts = result.data;
    renderProducts(allProducts);
  } catch (error) {
    console.error("Error fetching products:", error);
  }
}

// Render products with show more/less functionality
function renderProducts(products) {
  productGrid.innerHTML = "";

  const visibleProducts = showingAll ? products : products.slice(0, 9);

  visibleProducts.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");

    const productImage = document.createElement("img");
    productImage.src = product.frontImg;
    productImage.alt = product.name;
    productImage.classList.add("product-image");

    const productTitle = document.createElement("h2");
    productTitle.classList.add("product-title");
    productTitle.textContent = product.name;

    const productDescription = document.createElement("p");
    productDescription.classList.add("product-description");
    productDescription.textContent = product.details;

    const productFooter = document.createElement("div");
    productFooter.classList.add("product-footer");

    const price = document.createElement("span");
    price.classList.add("price");
    price.textContent = `$${product.price.toFixed(2)}`;

    const wishlistLink = document.createElement("a");
    wishlistLink.href = `../my_websites/buy.html?id=${product.id}`;

    const wishlistIcon = document.createElement("img");
    wishlistIcon.classList.add("wishlist-icon");
    wishlistIcon.src = "../assets/images/pocket.products.svg";
    wishlistIcon.alt = "Add to wishlist";

    wishlistLink.appendChild(wishlistIcon);
    productFooter.appendChild(price);
    productFooter.appendChild(wishlistLink);

    productCard.appendChild(productImage);
    productCard.appendChild(productTitle);
    productCard.appendChild(productDescription);
    productCard.appendChild(productFooter);

    productCard.addEventListener("click", () => {
      window.location.replace(`../my_websites/buy.html?id=${product.id}`);
    });

    productGrid.appendChild(productCard);
  });

  if (products.length > 9) {
    showMoreBtn.style.display = "block";
    showMoreBtn.textContent = showingAll ? "Show less" : "Show more";
  } else {
    showMoreBtn.style.display = "none";
  }
}

// Toggle search bar
function toggleSearchBar() {
  searchContainer.style.display = "block";
  searchInput.focus();
}

// Close search bar
function closeSearchBar() {
  searchContainer.style.display = "none";
  searchInput.value = "";
  showingAll = false;
  renderProducts(allProducts);
}

// Filter products based on search input
function filterProducts() {
  const query = searchInput.value.toLowerCase();
  const filteredProducts = allProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(query) ||
      product.details.toLowerCase().includes(query)
  );
  showingAll = false;
  renderProducts(filteredProducts);
}

// Toggle show more/less
showMoreBtn.addEventListener("click", () => {
  showingAll = !showingAll;
  renderProducts(allProducts);
});

// Init
loadItems();
fetchProducts();
