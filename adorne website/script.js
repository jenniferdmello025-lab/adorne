const cartButtons = document.querySelectorAll(".cart-btn");
const collectionButtons = document.querySelectorAll(".collection-filters .filter-btn");
const categoryButtons = document.querySelectorAll(".category-filters .category-btn");
const productCards = document.querySelectorAll(".product-card");

let selectedCollection = "all";
let selectedCategory = "all";

/* ADD TO CART */
cartButtons.forEach(button => {
    button.addEventListener("click", () => {
        const productName = button.dataset.name;
        const productPrice = button.dataset.price;

        let cart = JSON.parse(localStorage.getItem("adorneCart")) || [];

        const existingProduct = cart.find(item => item.name === productName);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                name: productName,
                price: Number(productPrice),
                quantity: 1
            });
        }

        localStorage.setItem("adorneCart", JSON.stringify(cart));
        alert(productName + " added to cart!");
    });
});

/* FILTER PRODUCTS */
function filterProducts() {
    productCards.forEach(card => {
        const cardCollection = card.dataset.category;
        const cardType = card.dataset.type;

        const matchesCollection =
            selectedCollection === "all" || cardCollection === selectedCollection;

        const matchesCategory =
            selectedCategory === "all" || cardType === selectedCategory;

        if (matchesCollection && matchesCategory) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

/* COLLECTION FILTERS */
collectionButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedCollection = button.dataset.filter;

        collectionButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        filterProducts();
    });
});

/* CATEGORY FILTERS */
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.type;

        categoryButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        filterProducts();
    });
});


/* AUTO-APPLY COLLECTION FILTER FROM URL */
const params = new URLSearchParams(window.location.search);
const collectionFromURL = params.get("collection");

if (collectionFromURL === "light" || collectionFromURL === "dark") {
    selectedCollection = collectionFromURL;

    collectionButtons.forEach(btn => {
        btn.classList.remove("active");

        if (btn.dataset.filter === collectionFromURL) {
            btn.classList.add("active");
        }
    });

    filterProducts();
}