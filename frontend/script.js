function loadProducts() {
  fetch("http://localhost:3000/api/products")
    .then(res => res.json())
    .then(data => {
      const div = document.getElementById("products");
      div.innerHTML = "";

      data.forEach(p => {
        const item = document.createElement("div");
        item.innerHTML = `${p.name} - ₹${p.price}`;
        div.appendChild(item);
      });
    });
}

function addProduct() {
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;

  fetch("http://localhost:3000/api/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, price })
  })
  .then(res => res.json())
  .then(() => {
    loadProducts();
  });
}

loadProducts();
