const products = [
    { id: 1, name: "T-Shirt", price: 299, image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTeZLvh7s8MaqPNgvp_X9VdAFPBH4xhXMoSap-jxdCJsZPXfNxm1sSXRNinS2C-b4Czv7ky545XddX67BC2cbeNi0NFWfFOZNw9hyh428d57IFULrHUBs4X3PflluiItGPShZbsZW9Osgs&usqp=CAc" },
    { id: 2, name: "Jeans", price: 799, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSsV2Kv_tA2kXozhVpTDlvV2at_FgGZs5C4A&s" },
    { id: 3, name: "Sneakers", price: 1299, image: "https://images.meesho.com/images/products/335371576/b0riy_512.webp?width=512" }
];

let cartCount = 0;

function renderProducts() {
    const productList = document.getElementById('product-list');
    products.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product';
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart()">Add to Cart</button>
        `;
        productList.appendChild(div);
    });
}

function addToCart() {
    cartCount++;
    document.getElementById('cart-count').textContent = cartCount;
}

window.onload = renderProducts;