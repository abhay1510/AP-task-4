let products = [
    { name: "Laptop", category: "electronics", price: 60000, rating: 4.5 },
    { name: "Shoes", category: "fashion", price: 1500, rating: 4.0 },
    { name: "Smartphone", category: "electronics", price: 25000, rating: 4.7 },
    { name: "T-Shirt", category: "fashion", price: 500, rating: 3.9 }
];

let container = document.getElementById("productContainer");

window.onload = () => showProducts(products);

function showProducts(list) {
    container.innerHTML = "";
    list.forEach(p => {
        container.innerHTML += `
            <div class="card">
                <h3>${p.name}</h3>
                <p>Category: ${p.category}</p>
                <p>Price: ₹${p.price}</p>
                <p>Rating: ⭐ ${p.rating}</p>
            </div>
        `;
    });
}

function filterProducts() {
    let category = document.getElementById("categoryFilter").value;
    let filtered = category === "all" ? products : products.filter(p => p.category === category);
    showProducts(filtered);
}

function sortProducts() {
    let option = document.getElementById("sortOption").value;
    let sorted = [...products];

    if (option === "low") sorted.sort((a, b) => a.price - b.price);
    if (option === "high") sorted.sort((a, b) => b.price - a.price);
    if (option === "rating") sorted.sort((a, b) => b.rating - a.rating);

    showProducts(sorted);
}
