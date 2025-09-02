const apiBase = "https://api.marikat.uz/api/v1/order/";

// When the page loads, fetch the products from localStorage and display them
window.addEventListener("load", () => {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const productsSummary = document.querySelector(".products-summary");

  let totalQuantity = 0;
  let totalPrice = 0;
  const productDetails = wishlist.map((item) => {
    return fetch(`http://45.130.148.64:8080/api/v1/products/one/${item.id}`)
      .then((res) => res.json())
      .then((data) => {
        const product = data.data;
        totalQuantity += item.quantity;
        totalPrice += product.price * item.quantity;
      });
  });

  // Wait for all products to be loaded and update the summary
  Promise.all(productDetails).then(() => {
    productsSummary.innerHTML = `Products (${totalQuantity}): <span>${totalPrice.toFixed(
      2
    )} $</span>`;
  });


  // Fetch and submit the order when the "Send" button is clicked
  const sendButton = document.querySelector(".send-button");

  sendButton.addEventListener("click", async function (e) {
    e.preventDefault();

    // Get customer info from the form
    const firstName = document.getElementById("first-name").value;
    const lastName = document.getElementById("last-name").value;
    const phone = document.querySelector("input[type='tel']").value;
    const email = document.querySelector("input[type='email']").value;
    const address = document.querySelector("textarea").value;

    // Check if the customer info is valid
    if (!firstName || !lastName || !phone || !email || !address) {
      alert("Please fill in all the customer details.");
      return;
    }

    // Get the products from the wishlist in localStorage
    const wishlist = JSON.parse(localStorage.getItem("wishlist"));
    if (!wishlist || wishlist.length === 0) {
      alert("Your wishlist is empty.");
      return;
    }

    // Create the products array for the order
    const products = wishlist.map((item) => ({
      productId: item.id,
      productName: item.name, // You may need to add product name in the localStorage object if not already present
      count: item.quantity,
      sizeId: item.sizeId, // Ensure that you store sizeId along with each item in the wishlist
      size: item.size, // Store the selected size in the wishlist as well
    }));

    // Prepare the order data to be sent to the backend
    const orderData = {
      firstName,
      lastName,
      phone,
      email,
      address,
      products,
    };

    try {
      // Send the order data to the backend
      const response = await fetch(`${apiBase}add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();

      if (response.ok) {
        alert("Your order has been successfully placed!");
        // Clear the wishlist after successful order submission
        localStorage.removeItem("wishlist");
        // Redirect to a confirmation page or home
        window.location.replace("/index.html");
      } else {
        throw new Error(result.message || "Error placing order.");
      }
    } catch (error) {
      console.error("Error submitting the order:", error);
      alert(
        "There was an error submitting your order. Please try again later."
      );
    }
  });
});
