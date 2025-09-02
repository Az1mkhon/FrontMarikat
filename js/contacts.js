const apiBase = "https://api.marikat.uz/api/v1/";

document.getElementById("contactFrom").addEventListener("submit", () => {
  const fullName = document.getElementById("contactName").value;
  const email = document.getElementById("contactEmail").value;
  const phone = document.getElementById("contactPhone").value;
  const message = document.getElementById("contact").value;
  try {
    const res = fetch(`${apiBase}contact/send`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ fullName, email, phone, message }),
    });
    if (!res.ok) throw new Error("Failed to add product");
  } catch (error) {
    console.error("Error fetching product details:", error);
  }
});
