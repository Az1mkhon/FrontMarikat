const apiBase = "https://api.marikat.uz/api/v1/products/"; // Replace with your actual API endpoint

const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

let selectedSizeId = null; // Store selected size ID

if (productId) {
  fetchProductDetails(productId); // Call function with retrieved ID
}

const thumbnailsContainer = document.querySelector(".thumbnails");
const mainImage = document.querySelector(".main-image");
const titleEl = document.querySelector(".product-title");
const priceEl = document.querySelector(".price");
const colorEl = document.querySelector(".color-value");
const sizeOptionsContainer = document.querySelector(".size-options");
const detailsList = document.querySelector(".details-list");
const toWishList = document.getElementById("to-wishlist");
const buyNow = document.getElementById("buy-now");

async function fetchProductDetails(productId) {
  try {
    const res = await fetch(`${apiBase}one/${productId}`);
    const data = await res.json();
    const product = data.data;

    mainImage.src = product.frontImg;

    // Set thumbnails
    thumbnailsContainer.innerHTML = "";
    product.imageUrls.forEach((url) => {
      const thumb = document.createElement("img");
      thumb.src = url;
      thumb.alt = "Product thumbnail";
      thumb.className = "thumbnail";

      thumb.addEventListener("click", () => {
        mainImage.src = thumb.src;
      });
      thumbnailsContainer.appendChild(thumb);
    });

    // Set title
    titleEl.textContent = product.name;

    // Set price
    priceEl.textContent = `$${parseFloat(product.price).toFixed(2)}`;

    // Set color
    colorEl.textContent = product.color;

    // Set sizes
    sizeOptionsContainer.innerHTML = "";
    product.sizes.forEach((size) => {
      const sizeDiv = document.createElement("div");
      sizeDiv.className = "size-option";
      sizeDiv.textContent = size["size"];
      sizeDiv.dataset.sizeId = size["id"]; // Store size ID as data attribute
      sizeOptionsContainer.appendChild(sizeDiv);

      // Add event listener to select size
      sizeDiv.addEventListener("click", () => {
        // Remove "selected" class from all size options
        document
          .querySelectorAll(".size-option")
          .forEach((div) => div.classList.remove("selected"));
        // Add "selected" class to the clicked size option
        sizeDiv.classList.add("selected");
        // Set selected size ID
        selectedSizeId = size["id"];
      });
    });

    // Process the details string from the API
    if (product.details) {
      const sentences = product.details
        .split(".")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);
      detailsList.innerHTML = ""; // Clear previous if needed

      sentences.forEach((sentence) => {
        const li = document.createElement("li");
        li.textContent = sentence + "."; // Add period back
        detailsList.appendChild(li);
      });
    }

    toWishList.addEventListener("click", (e) => {
      e.preventDefault();

      // Ensure a size is selected
      if (!selectedSizeId) {
        alert("Please select a size.");
        return;
      }

      // Assuming `product` is already defined and has the `id` and `price` properties
      const productId = product.id;

      // Get the selected size text based on the sizeId
      const selectedSizeText = sizeOptionsContainer.querySelector(
        `.size-option.selected`
      )?.textContent;

      if (!selectedSizeText) {
        alert("Please select a valid size.");
        return;
      }

      // Get the existing wishlist or create an empty array
      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

      // Check if the product is already in the wishlist
      const existingProduct = wishlist.find(
        (item) => item.id === productId && item.sizeId === selectedSizeId
      );
      if (existingProduct) {
        // If the product is already in the wishlist, update its quantity
        existingProduct.quantity += 1; // You can set this to a default quantity or increase by 1
      } else {
        // If the product is not in the wishlist, add it with quantity 1
        wishlist.push({
          id: productId,
          quantity: 1,
          sizeId: selectedSizeId,
          size: selectedSizeText, // Store selected size text
        });
      }

      // Save the updated wishlist to localStorage
      localStorage.setItem("wishlist", JSON.stringify(wishlist));

      // Redirect to wishlist page
      window.location.replace(`../my_websites/wishlist.html`);
    });
    buyNow.addEventListener("click", (e) => {
      e.preventDefault();

      // Ensure a size is selected
      if (!selectedSizeId) {
        alert("Please select a size.");
        return;
      }

      // Assuming `product` is already defined and has the `id` and `price` properties
      const productId = product.id;

      // Get the selected size text based on the sizeId
      const selectedSizeText = sizeOptionsContainer.querySelector(
        `.size-option.selected`
      )?.textContent;

      if (!selectedSizeText) {
        alert("Please select a valid size.");
        return;
      }

      // Get the existing wishlist or create an empty array
      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

      // Check if the product is already in the wishlist
      const existingProduct = wishlist.find(
        (item) => item.id === productId && item.sizeId === selectedSizeId
      );
      if (existingProduct) {
        // If the product is already in the wishlist, update its quantity
        existingProduct.quantity += 1; // You can set this to a default quantity or increase by 1
      } else {
        // If the product is not in the wishlist, add it with quantity 1
        wishlist.push({
          id: productId,
          quantity: 1,
          sizeId: selectedSizeId,
          size: selectedSizeText, // Store selected size text
        });
      }

      // Save the updated wishlist to localStorage
      localStorage.setItem("wishlist", JSON.stringify(wishlist));

      // Redirect to wishlist page
      window.location.replace(`../my_websites/check.html`);
    });
  } catch (error) {
    console.error("Error fetching product details:", error);
  }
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
      img.src = product.frontImg;
      img.alt = product.name;
      productImage.appendChild(img);

      // Create product title
      const productTitle = document.createElement("h3");
      productTitle.classList.add("product-title");
      productTitle.textContent = product.name;
      // Create product description
      const productDescription = document.createElement("p");
      productDescription.classList.add("product-description");
      productDescription.textContent = product.details;

      // Create product footer with price and add to cart button
      const productFooter = document.createElement("div");
      productFooter.classList.add("product-footer");

      const productPrice = document.createElement("div");
      productPrice.classList.add("product-price");
      const priceTag = document.createElement("span");
      priceTag.classList.add("price-tag");
      priceTag.textContent = `$${product.price}`;
      productPrice.appendChild(priceTag);
      productCard.addEventListener("click", () => {
        window.location.replace(`../my_websites/buy.html?id=${product.id}`);
      });

      const addToCartButton = document.createElement("a");
      addToCartButton.href = `../my_websites/buy.html?id=${product.id}`;
      addToCartButton.classList.add("add-to-cart");
      addToCartButton.innerHTML = `
           <img src="../assets/images/pocket.products.svg" alt="" />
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

fetchProductDetails();
