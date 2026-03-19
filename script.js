// Data for products per state (dummy data)
const stateProducts = {
    "andhra-pradesh": [
        { name: "Idli Mix", price: "₹250", img: "images/product1.jpg" },
        { name: "Pochampally Saree", price: "₹5,000", img: "images/product2.jpg" },
        { name: "Avakaya Pickle", price: "₹150", img: "images/product3.jpg" }
    ],
    "arunachal-pradesh": [
        { name: "Handwoven Shawl", price: "₹1,200", img: "images/product1.jpg" },
        { name: "Local Honey", price: "₹400", img: "images/product2.jpg" }
    ],
    // Add more states as needed (I've included a few; expand for all 36)
    "assam": [
        { name: "Assam Tea", price: "₹300", img: "images/product1.jpg" },
        { name: "Muga Silk Scarf", price: "₹2,500", img: "images/product2.jpg" }
    ],
    "bihar": [
        { name: "Madhubani Painting", price: "₹1,000", img: "images/product1.jpg" },
        { name: "Litti Chokha Mix", price: "₹200", img: "images/product2.jpg" }
    ],
    // ... (Repeat for all states/UTs. For brevity, only a few are shown. Copy-paste and customize.)
    "west-bengal": [
        { name: "Darjeeling Tea", price: "₹500", img: "images/product1.jpg" },
        { name: "Bengali Sweet Box", price: "₹600", img: "images/product2.jpg" }
    ],
    "delhi": [
        { name: "Delhi Chat Masala", price: "₹100", img: "images/product1.jpg" },
        { name: "Handicraft Doll", price: "₹300", img: "images/product2.jpg" }
    ]
    // Add the rest similarly
};

// Handle state selection on home page
if (document.getElementById('state-dropdown')) {
    document.getElementById('state-dropdown').addEventListener('change', function() {
        const selectedState = this.value;
        if (selectedState) {
            window.location.href = `state.html?state=${selectedState}`;
        }
    });
}

// Load state-specific content on state.html
if (window.location.pathname.includes('state.html')) {
    const urlParams = new URLSearchParams(window.location.search);
    const state = urlParams.get('state');
    const stateName = state.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()); // Capitalize

    document.getElementById('page-title').textContent = `${stateName} Products`;
    document.getElementById('state-name').textContent = `Explore Products from ${stateName}`;

    const products = stateProducts[state] || [];
    const productList = document.getElementById('product-list');

    if (products.length > 0) {
        products.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.className = 'product';
            productDiv.innerHTML = `
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.price}</p>
                <button>Buy Now</button>
            `;
            productList.appendChild(productDiv);
        });
    } else {
        productList.innerHTML = '<p>No products available for this state yet.</p>';
    }
}