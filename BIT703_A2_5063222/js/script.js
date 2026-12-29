// PRODUCT DATA
const products = [
    {
        id: 1,
        name: "Summit Trek Backpack",
        category: "Hiking & Trekking",
        price: 189.00,
        image: "images/products/summit-backpack.png",
        description: "A durable hiking backpack for day trips and overnight adventures.",
        models: [
            { name: "25L", price: 189.00 },
            { name: "35L", price: 219.00 }
        ],
        reviews: [
            {
                userName: "Jane Smith",
                date: "2026-11-18",
                rating: 5,
                comment: "Excellent quality and very comfortable to wear. Plenty of room for everything I needed on my weekend hiking trip. The adjustable straps make a big difference."
            },
            {
                userName: "David Jones",
                date: "2026-10-29",
                rating: 4,
                comment: "A great backpack with plenty of useful storage compartments. It feels durable and handles longer walks really well. Would definitely recommend it."
            }
        ]
    },
    {
        id: 2,
        name: "Alpine Explorer Tent",
        category: "Camping",
        price: 349.00,
        image: "images/products/alpine-tent.png",
        description: "A lightweight tent designed for camping and outdoor exploration.",
        models: [
            { name: "2 Person", price: 349.00 },
            { name: "3 Person", price: 399.00 }
        ],
        reviews: [
            {
                userName: "Sarah Williams",
                date: "2026-11-22",
                rating: 5,
                comment: "Really impressed with this tent! It was easy to set up and provided plenty of space for a comfortable weekend camping trip. Great quality for the price."
            },
            {
                userName: "Michael Brown",
                date: "2026-10-14",
                rating: 4,
                comment: "A lightweight and practical tent. It packed away easily and kept us comfortable during our camping trip. Very happy with this purchase."
            }
        ]
    },
    {
        id: 3,
        name: "Ridgewalker Hiking Boots",
        category: "Hiking & Trekking",
        price: 219.00,
        image: "images/products/ridgewalker-boots.png",
        description: "Supportive outdoor footwear for rugged walking trails.",
        models: [
            { name: "Size 7", price: 219.00 },
            { name: "Size 8", price: 219.00 },
            { name: "Size 9", price: 219.00 },
            { name: "Size 10", price: 219.00 },
            { name: "Size 11", price: 219.00 },
            { name: "Size 12", price: 219.00 }
        ],
        reviews: [
            {
                userName: "Emma Wilson",
                date: "2026-12-02",
                rating: 5,
                comment: "These boots are fantastic! They provide excellent support and grip on uneven trails. Comfortable from the first hike and well worth the price."
            },
            {
                userName: "James Taylor",
                date: "2026-11-05",
                rating: 5,
                comment: "Great quality boots with a comfortable fit. I've used them on several different trails and they've performed brilliantly. Would happily buy them again."
            }
        ]
    },
    {
        id: 4,
        name: "Trailblazer Insulated Bottle",
        category: "Outdoor Accessories",
        price: 49.00,
        image: "images/products/trailblazer-bottle.png",
        description: "A reusable insulated bottle for staying hydrated outdoors.",
        models: [
            { name: "750ml", price: 49.00 },
            { name: "1L", price: 59.00 }
        ],
        reviews: [
            {
                userName: "Olivia Martin",
                date: "2026-11-25",
                rating: 5,
                comment: "I take this bottle everywhere! It keeps my drinks cold for hours and fits nicely into my backpack's side pocket. A really useful outdoor essential."
            },
            {
                userName: "Daniel Clark",
                date: "2026-10-19",
                rating: 4,
                comment: "Good quality insulated bottle that does exactly what it promises. Easy to carry and a great size for day trips and outdoor activities."
            }
        ]
    },
    {
        id: 5,
        name: "Alpine Trekking Poles",
        category: "Hiking & Trekking",
        price: 89.00,
        image: "images/products/trekking-poles.png",
        description: "Adjustable walking poles for extra stability on trails.",
        models: [
            { name: "Aluminium", price: 89.00 },
            { name: "Carbon Fibre", price: 129.00 }
        ],
        reviews: [
            {
                userName: "Sophie Anderson",
                date: "2026-11-30",
                rating: 5,
                comment: "These poles have made a huge difference on steep walking tracks. They're easy to adjust, lightweight and provide great stability. Very pleased with them."
            },
            {
                userName: "Thomas White",
                date: "2026-10-21",
                rating: 4,
                comment: "Solid and reliable trekking poles. They feel comfortable to use and are easy to pack away after a walk. Great addition to my hiking gear."
            }
        ]
    },
    {
        id: 6,
        name: "Wilderness Sleeping Bag",
        category: "Camping",
        price: 159.00,
        image: "images/products/wilderness-sleeping-bag.png",
        description: "A compact sleeping bag for camping trips.",
        models: [
            { name: "0°C", price: 159.00 },
            { name: "-5°C", price: 199.00 }
        ],
        reviews: [
        {
            userName: "Charlotte Evans",
            date: "2026-12-10",
            rating: 5,
            comment: "Very comfortable sleeping bag that kept me warm during a chilly camping weekend. Packs down nicely and doesn't take up too much room. Excellent purchase!"
        },
        {
            userName: "Jack Thompson",
            date: "2026-11-12",
            rating: 4,
            comment: "A comfortable and practical sleeping bag for outdoor adventures. It kept me warm overnight and was easy to pack away the next morning."
        }
    ]
    }
];

// GENERATE STAR RATINGS
function generateStars(rating) {
    const roundedRating = Math.round(rating * 2) / 2;

    const fullStars = Math.floor(roundedRating);
    const hasHalfStar = roundedRating % 1 === 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
        '<i class="bi bi-star-fill" aria-hidden="true"></i>'.repeat(fullStars) +
        (hasHalfStar ? '<i class="bi bi-star-half" aria-hidden="true"></i>' : '') +
        '<i class="bi bi-star" aria-hidden="true"></i>'.repeat(emptyStars)
    );
}

// CALCULATE PRODUCT AVERAGE RATING
function getAverageRating(product) {
    if (!product.reviews || product.reviews.length === 0) {
        return 0;
    }

    const totalRating = product.reviews.reduce(
        (total, review) => total + review.rating,
        0
    );

    return Number((totalRating / product.reviews.length).toFixed(1));
}

// GET CART ITEMS FROM LOCAL STORAGE
function getCartItems() {
    try {
        const cartItems = JSON.parse(localStorage.getItem("aotearoaCart")) || [];
        return Array.isArray(cartItems) ? cartItems : [];
    } catch {
        return [];
    }
}

// SAVE CART ITEMS TO LOCAL STORAGE
function saveCartItems(cartItems) {
    localStorage.setItem("aotearoaCart", JSON.stringify(cartItems));
}

// CHECK IF THE CART CONTAINS VALID ITEMS
function hasValidCartItems() {
    const cartItems = getCartItems();

    return cartItems.some(item => {
        const product = products.find(
            product => product.id === item.productId
        );

        const model = product?.models[item.modelIndex];

        return (
            model &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
    });
}


// HOME PAGE
// Featured products carousel elements
const productCards = document.querySelectorAll(".product-card");
const previousButton = document.querySelector(".previous-button");
const nextButton = document.querySelector(".next-button");
const carousel = document.querySelector(".featured-carousel");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; // Check if the user prefers reduced motion

// Only run carousel code if the elements exist
if (productCards.length === 2 && previousButton && nextButton && carousel) {

    // Current carousel position
    let currentIndex = 0;

    // Automatic carousel settings
    const carouselInterval = 4000; // 4 seconds
    let carouselTimer;

    // Display featured products
    function displayFeaturedProducts() {

        // Loop through the two product display areas
        productCards.forEach((card, index) => {

            // Calculate which product to display
            const productIndex = (currentIndex + index) % products.length;

            // Get the product information
            const product = products[productIndex];

            // Insert the product information into the HTML
            card.innerHTML = `
                <a href="product.html?id=${product.id}" class="featured-product-link">

                    <img src="${product.image}"
                        alt="${product.name}"
                        class="product-image">

                    <h3 class="product-name">${product.name}</h3>

                    <p class="product-price">
                        NZ$${product.price.toFixed(2)}
                    </p>
                </a>
            `;
        });
    }

    // Start automatic carousel
    function startCarousel() {

        // Clear any existing timer
        clearInterval(carouselTimer);

        // Automatically advance to the next product
        carouselTimer = setInterval(() => {
            currentIndex = (currentIndex + 1) % products.length;
            displayFeaturedProducts();
        }, carouselInterval);
    }

    // Previous button
    previousButton.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + products.length) % products.length;
        displayFeaturedProducts();
        if (!prefersReducedMotion) {
            startCarousel();
        }
    });

    // Next button
    nextButton.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % products.length;
        displayFeaturedProducts();
        if (!prefersReducedMotion) {
            startCarousel();
        }
    });

    // Pause carousel when hovering
    carousel.addEventListener("mouseenter", () => {
        clearInterval(carouselTimer);
    });

    // Resume carousel when not hovering
    carousel.addEventListener("mouseleave", () => {
        if (!prefersReducedMotion) {
            startCarousel();
        }
    });

    // Display initial featured products
    displayFeaturedProducts();

    // Start automatic carousel if reduced motion is not preferred
    if (!prefersReducedMotion) {
        startCarousel();
    }
}

// Product showcase 
// Select products to display
const showcaseProducts = [
    products[0], // Summit Trek Backpack (large)
    products[1], // Alpine Explorer Tent
    products[2], // Ridgewalker Hiking Boots
    products[3], // Trailblazer Insulated Bottle
    products[4]  // Alpine Trekking Poles
];

// Select the product containers
const showcaseCards = document.querySelectorAll(".showcase-product");

// Only run if the showcase containers exist
if (showcaseCards.length === 5) {

    // Display each product
    showcaseCards.forEach((card, index) => {

        const product = showcaseProducts[index];

        // Get the lowest model price
        const startingPrice = Math.min(
            ...product.models.map(model => model.price)
        );

        // Insert product information
        card.innerHTML = `
            <a href="product.html?id=${product.id}">

                <img src="${product.image}"
                     alt="${product.name}"
                     class="showcase-image">

                <div class="showcase-product-info">

                    <h3 class="showcase-product-name">
                        ${product.name}
                    </h3>

                    <div class="showcase-product-rating"
                         aria-label="${getAverageRating(product)} out of 5 stars">
                        ${generateStars(getAverageRating(product))}
                    </div>

                </div>

                <p class="showcase-product-price">
                    From NZ$${startingPrice.toFixed(2)}
                </p>

            </a>
        `;
    });
}

// Back to top button
const backToTopButton = document.querySelector(".back-to-top");

if (backToTopButton) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add("show");
        } else {
            backToTopButton.classList.remove("show");
        }
    });
}


// SHOP PAGE
const shopProductCards = document.querySelectorAll(".shop-product-card");

if (shopProductCards.length === 6) {

    shopProductCards.forEach((card, index) => {
        const product = products[index];

        // Find the lowest model price
        const startingPrice = Math.min(
            ...product.models.map(model => model.price)
        );

        card.innerHTML = `
            <a href="product.html?id=${product.id}"
               class="shop-product-link">

                <img src="${product.image}"
                     alt="${product.name}"
                     class="shop-product-image">

                <div class="shop-product-details">
                    <h3 class="shop-product-name">
                        ${product.name}
                    </h3>

                    <div class="shop-product-rating"
                         aria-label="${getAverageRating(product)} out of 5 stars">
                        ${generateStars(getAverageRating(product))}
                    </div>

                    <p class="shop-product-price">
                        From NZ$${startingPrice.toFixed(2)}
                    </p>
                </div>

            </a>
        `;
    });
}


// PRODUCT DETAIL PAGE
const productDetailImage = document.querySelector(".product-detail-image");
const productDetailName = document.querySelector(".product-detail-name");
const productRatingStars = document.querySelector(".product-rating-stars");
const productReviewCount = document.querySelector(".product-review-count");
const productDetailPrice = document.querySelector(".product-detail-price");
const productModelSelect = document.querySelector(".product-model-select");
const productDetailDescription = document.querySelector(".product-detail-description");

if (
    productDetailImage &&
    productDetailName &&
    productRatingStars &&
    productReviewCount &&
    productDetailPrice &&
    productModelSelect &&
    productDetailDescription
) {
    // Get the product ID from URL
    const urlParameters = new URLSearchParams(window.location.search);
    const productId = Number(urlParameters.get("id"));

    // Find the product with the matching ID
    const currentProduct = products.find(product => product.id === productId);

    if (currentProduct) {

        // Display product details
        productDetailImage.src = currentProduct.image;
        productDetailImage.alt = currentProduct.name;

        productDetailName.textContent = currentProduct.name;

        const averageRating = getAverageRating(currentProduct);

        productRatingStars.innerHTML = generateStars(averageRating);

        productRatingStars.setAttribute(
            "aria-label",
            `${averageRating} out of 5 stars`
        );

        productDetailDescription.textContent = currentProduct.description;

        // Populate model selection dropdown
        productModelSelect.innerHTML = "";

        currentProduct.models.forEach((model, index) => {
            const option = new Option(model.name, index);
            productModelSelect.add(option);
        });

        // Display the price of the selected model
        function updateProductPrice() {
            const selectedModel = currentProduct.models[
                Number(productModelSelect.value)
            ];

            productDetailPrice.textContent =
                `NZ$${selectedModel.price.toFixed(2)}`;
        }

        updateProductPrice();

        productModelSelect.addEventListener("change", updateProductPrice);

        // Add to Cart functionality
        const addToCartButton = document.querySelector(".add-to-cart-button");
        const cartFeedback = document.querySelector(".cart-feedback");

        if (addToCartButton) {
            addToCartButton.addEventListener("click", () => {
                const modelIndex = Number(productModelSelect.value);

                // Check if a valid model is selected
                if (
                    !Number.isInteger(modelIndex) ||
                    modelIndex < 0 ||
                    modelIndex >= currentProduct.models.length
                ) {
                    cartFeedback.textContent = "Please select a product model.";
                    return;
                }

                const cartItems = getCartItems();

                // Check if the product with the selected model already exists in the cart
                const existingItem = cartItems.find(item =>
                    item.productId === currentProduct.id &&
                    item.modelIndex === modelIndex
                );

                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cartItems.push({
                        productId: currentProduct.id,
                        modelIndex: modelIndex,
                        quantity: 1
                    });
                }

                // Save the updated cart
                saveCartItems(cartItems);

                // Confirmation feedback to the user
                const selectedModel = currentProduct.models[modelIndex];
                cartFeedback.textContent =
                    `${currentProduct.name} (${selectedModel.name}) added to cart.`;
            });
        }

        // Display similar products based on category
        const similarProductsGrid = document.querySelector(".similar-products-grid");

        if (similarProductsGrid) {
            const similarProducts = products.filter(product =>
                product.category === currentProduct.category &&
                product.id !== currentProduct.id
            );

            if (similarProducts.length > 0) {
                similarProducts.forEach(product => {
                    const startingPrice = Math.min(
                        ...product.models.map(model => model.price)
                    );

                    const productCard = document.createElement("div");
                    productCard.className = "col-12 col-md-6 col-lg-4";

                    productCard.innerHTML = `
                        <div class="similar-product-card">
                            <a href="product.html?id=${product.id}"
                            class="similar-product-link">

                                <img src="${product.image}"
                                    alt="${product.name}"
                                    class="shop-product-image">

                                <div class="shop-product-details">
                                    <h3 class="shop-product-name">${product.name}</h3>

                                    <div class="shop-product-rating"
                                        aria-label="${getAverageRating(product)} out of 5 stars">
                                        ${generateStars(getAverageRating(product))}
                                    </div>

                                    <p class="shop-product-price">
                                        From NZ$${startingPrice.toFixed(2)}
                                    </p>
                                </div>

                            </a>
                        </div>
                    `;

                    similarProductsGrid.appendChild(productCard);
                });
            } else {
                similarProductsGrid.innerHTML = `
                    <p class="col-12 text-center">
                        No similar products are currently available.
                    </p>
                `;
            }
        }

        // Display product reviews
        const productReviews = document.querySelector(".product-reviews");

        if (productReviews) {
            const reviews = currentProduct.reviews || [];

            // Update the review count text
            productReviewCount.textContent =
                `${reviews.length} ${reviews.length === 1 ? "Review" : "Reviews"}`;

            if (reviews.length > 0) {
                reviews.forEach(review => {
                    const reviewElement = document.createElement("div");
                    reviewElement.className = "product-review row g-3";

                    // Format the review date to a more readable format
                    const reviewDate = new Date(`${review.date}T00:00:00`);
                    const formattedDate = reviewDate.toLocaleDateString("en-NZ", {
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                    });

                    reviewElement.innerHTML = `
                        <div class="col-12 col-md-4 review-user-details">

                        <div class="review-user-info">
                            <img src="images/profile-placeholder.png"
                                alt=""
                                class="review-profile-image">

                            <div class="review-user-text">
                                <h3 class="review-user-name">${review.userName}</h3>
                                <p class="review-date">${formattedDate}</p>

                                <div class="review-rating"
                                    aria-label="${review.rating} out of 5 stars">
                                    ${generateStars(review.rating)}
                                </div>
                            </div>
                        </div>

                        <hr class="review-user-divider">

                        </div>

                        <div class="col-12 col-md-8">
                            <p class="review-comment">${review.comment}</p>
                        </div>
                    `;

                    productReviews.appendChild(reviewElement);
                });
            } else {
                productReviews.innerHTML = `
                    <p>No reviews are available for this product yet.</p>
                `;
            }
        }
    } else {
        // Handle case where the product is not found
        productDetailName.textContent = "Product Not Found";
        productDetailDescription.textContent =
            "Sorry, we couldn't find the product you are looking for.";

        productDetailImage.hidden = true;
        productRatingStars.textContent = "";
        productReviewCount.textContent = "";
        productDetailPrice.textContent = "";
        productModelSelect.disabled = true;
    }
}


// CART PAGE
const cartItemsContainer = document.querySelector(".cart-items");
const cartNextButton = document.querySelector(".cart-next-button");

// Update the cart summary
function updateCartSummary() {
    const subtotalElement = document.querySelector(".summary-subtotal");
    const shippingElement = document.querySelector(".summary-shipping");
    const taxesElement = document.querySelector(".summary-taxes");
    const totalElement = document.querySelector(".summary-total-amount");

    // Stop if the summary elements aren't available
    if (
        !subtotalElement ||
        !shippingElement ||
        !taxesElement ||
        !totalElement
    ) {
        return;
    }

    const cartItems = getCartItems();

    // Disable the Next button if the cart has no valid items
    if (cartNextButton) {
        const hasItems = hasValidCartItems();

        cartNextButton.classList.toggle("disabled", !hasItems);

        if (hasItems) {
            cartNextButton.href = "shipping.html";
            cartNextButton.removeAttribute("aria-disabled");
        } else {
            cartNextButton.removeAttribute("href");
            cartNextButton.setAttribute("aria-disabled", "true");
        }
    }

    // Calculate subtotal using product and model prices
    const subtotal = cartItems.reduce((total, item) => {
        const product = products.find(
            product => product.id === item.productId
        );

        const model = product?.models[item.modelIndex];

        if (
            !model ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1
        ) {
            return total;
        }

        return total + model.price * item.quantity;
    }, 0);

    // Calculate shipping
    const shipping = subtotal === 0 || subtotal >= 600 ? 0 : 7;

    // Calculate the GST component of the GST-inclusive total
    const taxes = subtotal * 15 / 115;

    // Calculate final total
    const total = subtotal + shipping;

    // Display amounts
    subtotalElement.textContent = `NZ$${subtotal.toFixed(2)}`;
    shippingElement.textContent = `NZ$${shipping.toFixed(2)}`;
    taxesElement.textContent = `NZ$${taxes.toFixed(2)}`;
    totalElement.textContent = `NZ$${total.toFixed(2)}`;
}

// Display cart items
function displayCartItems() {
    if (!cartItemsContainer) {
        return;
    }

    const cartItems = getCartItems();

    // Clear existing cart items
    cartItemsContainer.innerHTML = "";

    // Display message if cart is empty
    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = `
            <p class="empty-cart-message">
                Your shopping cart is currently empty.
            </p>
        `;
        updateCartSummary();
        return;
    }

    cartItems.forEach((item, index) => {
        // Find the matching product and model
        const product = products.find(
            product => product.id === item.productId
        );

        const model = product?.models[item.modelIndex];

        // Skip invalid cart entries
        if (
            !product ||
            !model ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1
        ) {
            return;
        }

        // Create the cart product row
        const cartItemElement = document.createElement("div");
        cartItemElement.className = "cart-item row align-items-center g-3";

        cartItemElement.innerHTML = `
            <div class="col-12 col-md-8">
                <div class="cart-product">
                    <img src="${product.image}"
                         alt="${product.name}"
                         class="cart-product-image">

                    <div class="cart-product-information">
                        <h3 class="cart-product-name">${product.name}</h3>
                        <p class="cart-product-description">${model.name}</p>
                        <p class="cart-product-price">
                            NZ$${model.price.toFixed(2)}
                        </p>
                    </div>
                </div>
            </div>

            <div class="col-12 col-md-4">
                <div class="cart-item-controls">
                    <input type="number"
                           class="form-control cart-quantity"
                           value="${item.quantity}"
                           min="1"
                           step="1"
                           aria-label="Quantity of ${product.name}">

                    <button type="button"
                            class="remove-cart-item"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title="Remove from cart"
                            aria-label="Remove ${product.name} from cart">
                        <i class="bi bi-x-lg" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        `;

        cartItemsContainer.appendChild(cartItemElement);

        // Quantity input 
        const quantityInput = cartItemElement.querySelector(".cart-quantity");

        quantityInput.addEventListener("change", () => {
            const newQuantity = Number(quantityInput.value);

            // Validate the quantity
            if (
                !Number.isInteger(newQuantity) ||
                newQuantity < 1
            ) {
                quantityInput.value = cartItems[index].quantity;
                return;
            }

            // Update and save the quantity
            cartItems[index].quantity = newQuantity;
            saveCartItems(cartItems);
            updateCartSummary();
        });

        // Remove item
        const removeButton = cartItemElement.querySelector(".remove-cart-item");

        removeButton.addEventListener("click", () => {
            cartItems.splice(index, 1);

            saveCartItems(cartItems);
            displayCartItems();
        });

        // Initialize Bootstrap tooltip for the remove button
        new bootstrap.Tooltip(removeButton);
    });

    updateCartSummary();
}

// Display cart items on page load
displayCartItems();


// SHIPPING DETAILS PAGE
// Check if the cart has valid items before allowing access to shipping or payment pages
if (
    (window.location.pathname.endsWith("/shipping.html") ||
     window.location.pathname.endsWith("/payment.html")) &&
    !hasValidCartItems()
) {
    window.location.href = "cart.html";
}

const orderItems = document.querySelector(".order-items");

if (orderItems) {
    const cartItems = getCartItems();

    orderItems.innerHTML = "";

    if (cartItems.length === 0) {
        orderItems.innerHTML =
            `<p class="empty-cart-message">Your shopping cart is currently empty.</p>`;
    } else {
        cartItems.forEach(item => {
            const product = products.find(product => product.id === item.productId);
            const model = product?.models[item.modelIndex];

            if (
                !product ||
                !model ||
                !Number.isInteger(item.quantity) ||
                item.quantity < 1
            ) {
                return;
            }

            const orderItem = document.createElement("div");
            orderItem.className = "order-item";

            orderItem.innerHTML = `
                <img src="${product.image}"
                     alt="${product.name}"
                     class="order-item-image">

                <div class="order-item-information">
                    <h3 class="order-item-name">${product.name}</h3>
                    <p class="order-item-description">
                        ${model.name} × ${item.quantity}
                    </p>
                </div>

                <p class="order-item-price">
                    NZ$${(model.price * item.quantity).toFixed(2)}
                </p>
            `;

            orderItems.appendChild(orderItem);
        });
    }
}

// Shipping cost and order summary
const shippingForm = document.querySelector("#shipping-form");

if (shippingForm && orderItems) {
    const subtotalElement = document.querySelector(".summary-subtotal");
    const shippingElement = document.querySelector(".summary-shipping");
    const taxesElement = document.querySelector(".summary-taxes");
    const totalElement = document.querySelector(".summary-total-amount");

    const deliveryOptions = document.querySelectorAll(
        'input[name="delivery"]'
    );

    const deliveryTitles = document.querySelectorAll(
        ".delivery-option-title"
    );

    // Calculate the cart subtotal
    const cartItems = getCartItems();

    const subtotal = cartItems.reduce((total, item) => {
        const product = products.find(
            product => product.id === item.productId
        );
        const model = product?.models[item.modelIndex];

        if (
            !model ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1
        ) {
            return total;
        }

        return total + model.price * item.quantity;
    }, 0);

    // Update the standard delivery description
    const standardShippingCost = subtotal >= 600 ? 0 : 7;

    deliveryTitles[0].textContent = standardShippingCost === 0
        ? "Free Shipping"
        : "Shipping - NZ$7.00";

    // Restore the previously selected delivery option
    const savedDelivery = localStorage.getItem("aotearoaDelivery");

    if (savedDelivery === "standard" || savedDelivery === "next-day") {
        const savedOption = document.querySelector(
            `input[name="delivery"][value="${savedDelivery}"]`
        );

        if (savedOption) {
            savedOption.checked = true;
        }
    }

    // Update the order summary
    function updateShippingSummary() {
        const selectedDelivery = document.querySelector(
            'input[name="delivery"]:checked'
        )?.value;

        const shipping = selectedDelivery === "next-day"
            ? 20
            : standardShippingCost;

        const taxes = subtotal * 15 / 115;
        const total = subtotal + shipping;

        subtotalElement.textContent = `NZ$${subtotal.toFixed(2)}`;
        shippingElement.textContent = `NZ$${shipping.toFixed(2)}`;
        taxesElement.textContent = `NZ$${taxes.toFixed(2)}`;
        totalElement.textContent = `NZ$${total.toFixed(2)}`;

        localStorage.setItem("aotearoaDelivery", selectedDelivery);
    }

    // Listen for changes to the delivery option
    deliveryOptions.forEach(option => {
        option.addEventListener("change", updateShippingSummary);
    });

    // Display the initial order summary
    updateShippingSummary();
}

// Shipping details form
const shippingDetailsForm = document.querySelector("#shipping-form");

if (shippingDetailsForm) {
    // Required text fields
    const requiredTextFields = [
        "first-name",
        "last-name",
        "address",
        "city",
        "postal-code",
        "phone-number"
    ];

    const phoneNumber = document.querySelector("#phone-number");
    const phonePattern = /^(?:0(?:2\d|[3-9])|\+64[\s-]?(?:2\d|[3-9]))[\s-]?\d{3}[\s-]?\d{4}$/;

    // Restore previously saved shipping details
    const savedShippingDetails = localStorage.getItem(
        "aotearoaShippingDetails"
    );

    if (savedShippingDetails) {
        try {
            const shippingDetails = JSON.parse(savedShippingDetails);

            document.querySelector("#first-name").value =
                shippingDetails.firstName || "";
            document.querySelector("#last-name").value =
                shippingDetails.lastName || "";
            document.querySelector("#address").value =
                shippingDetails.address || "";
            document.querySelector("#address-2").value =
                shippingDetails.address2 || "";
            document.querySelector("#country").value =
                shippingDetails.country || "";
            document.querySelector("#city").value =
                shippingDetails.city || "";
            document.querySelector("#postal-code").value =
                shippingDetails.postalCode || "";
            document.querySelector("#phone-number").value =
                shippingDetails.phone || "";

        } catch (error) {
            console.error("Unable to restore shipping details:", error);
        }
    }

    // Revalidate fields when the user changes their input
    requiredTextFields.forEach(fieldId => {
        const field = document.querySelector(`#${fieldId}`);

        field.addEventListener("input", () => {
            if (fieldId === "postal-code") {
                field.setCustomValidity(
                    field.value.trim() === "" ||
                    /^\d{4}$/.test(field.value.trim())
                        ? ""
                        : "Please enter a valid four-digit New Zealand postcode."
                );
            } else if (fieldId === "phone-number") {
                field.setCustomValidity(
                    field.value.trim() === "" ||
                    phonePattern.test(field.value.trim())
                        ? ""
                        : "Please enter a valid New Zealand phone number."
                );
            } else {
                field.setCustomValidity(
                    field.value.trim() === ""
                        ? "This field is required."
                        : ""
                );
            }
        });
    });

    // Handle shipping details form submission
    shippingDetailsForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!hasValidCartItems()) {
            alert("Your cart is empty. Please add products before continuing.");
            window.location.href = "cart.html";
            return;
        }

        // Check that required text fields are not empty or whitespace-only
        requiredTextFields.forEach(fieldId => {
            const field = document.querySelector(`#${fieldId}`);

            field.setCustomValidity(
                field.value.trim() === ""
                    ? "This field is required."
                    : ""
            );
        });

        // Validate New Zealand postcode
        const postalCode = document.querySelector("#postal-code");

        if (postalCode.value.trim() !== "") {
            postalCode.setCustomValidity(
                /^\d{4}$/.test(postalCode.value.trim())
                    ? ""
                    : "Please enter a valid four-digit New Zealand postcode."
            );
        }

        // Validate New Zealand phone number
        if (phoneNumber.value.trim() !== "") {
            phoneNumber.setCustomValidity(
                phonePattern.test(phoneNumber.value.trim())
                    ? ""
                    : "Please enter a valid New Zealand phone number."
            );
        }

        // Check form validity
        if (!shippingDetailsForm.checkValidity()) {
            shippingDetailsForm.reportValidity();
            return;
        }

        // Save shipping details
        const shippingDetails = {
            firstName: document.querySelector("#first-name").value.trim(),
            lastName: document.querySelector("#last-name").value.trim(),
            address: document.querySelector("#address").value.trim(),
            address2: document.querySelector("#address-2").value.trim(),
            country: document.querySelector("#country").value,
            city: document.querySelector("#city").value.trim(),
            postalCode: document.querySelector("#postal-code").value.trim(),
            phone: document.querySelector("#phone-number").value.trim()
        };

        localStorage.setItem(
            "aotearoaShippingDetails",
            JSON.stringify(shippingDetails)
        );

        window.location.href = "payment.html";
    });
}


// PAYMENT PAGE 
// Payment method selection
const paymentForm = document.querySelector("#payment-form");

if (paymentForm) {
    const paymentMethods = paymentForm.querySelectorAll(
        'input[name="payment-method"]'
    );

    const creditCardDetails = document.querySelector(
        "#credit-card-details"
    );

    function updatePaymentMethod() {
        const selectedMethod = paymentForm.querySelector(
            'input[name="payment-method"]:checked'
        ).value;

        const isCreditCard = selectedMethod === "credit-card";

        creditCardDetails.hidden = !isCreditCard;

        if (!isCreditCard) {
            creditCardDetails.querySelectorAll("input").forEach(input => {
                input.setCustomValidity("");
            });
        }

        creditCardDetails.querySelectorAll("input").forEach(input => {
            input.required = isCreditCard;
        });
    }

    paymentMethods.forEach(method => {
        method.addEventListener("change", updatePaymentMethod);
    });

    updatePaymentMethod();

    // Validation for credit card details
    const cardNumber = document.querySelector("#card-number");
    const cardExpiry = document.querySelector("#card-expiry");
    const cardCvv = document.querySelector("#card-cvv");
    const cardholderName = document.querySelector("#cardholder-name");

    function validateCardDetails() {
        const number = cardNumber.value.replace(/\s/g, "");
        const expiry = cardExpiry.value.trim();
        const cvv = cardCvv.value.trim();
        const name = cardholderName.value.trim();

        if (!/^\d{16}$/.test(number)) {
            cardNumber.setCustomValidity("Enter a valid 16-digit card number.");
        } else {
            cardNumber.setCustomValidity("");
        }

        const expiryMatch = expiry.match(/^(0[1-9]|1[0-2])\s*\/?\s*(\d{2})$/);

        if (!expiryMatch) {
            cardExpiry.setCustomValidity("Enter the expiry date in MM/YY format.");
        } else {
            const month = Number(expiryMatch[1]);
            const year = 2000 + Number(expiryMatch[2]);
            const today = new Date();
            const currentMonth = today.getFullYear() * 12 + today.getMonth();
            const expiryMonth = year * 12 + month - 1;

            cardExpiry.setCustomValidity(
                expiryMonth < currentMonth
                    ? "This card has expired."
                    : ""
            );
        }

        cardCvv.setCustomValidity(
            /^\d{3,4}$/.test(cvv)
                ? ""
                : "Enter a 3 or 4-digit CVV."
        );

        cardholderName.setCustomValidity(
            /^[\p{L}][\p{L}\p{M} '\-.]*$/u.test(name)
                ? ""
                : "Enter a valid cardholder name."
        );
    }

    // Revalidate card details on input
    [cardNumber, cardExpiry, cardCvv, cardholderName].forEach(input => {
        input.addEventListener("input", validateCardDetails);
    });

    // Handle payment form submission
    paymentForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!hasValidCartItems()) {
            alert("Your cart is empty. Please add products before continuing.");
            window.location.href = "cart.html";
            return;
        }

        const selectedMethod = paymentForm.querySelector(
            'input[name="payment-method"]:checked'
        ).value;

        if (selectedMethod === "credit-card") {
            validateCardDetails();

            if (!paymentForm.checkValidity()) {
                paymentForm.reportValidity();
                return;
            }
        }

        if (selectedMethod === "paypal") {
            alert("PayPal demo payment selected. No payment has been processed.");
            return;
        }

        alert("Demo payment successful! No actual payment has been processed.");
    });
}

// Display order summary on payment page
const paymentOrderSummary = document.querySelector(".payment-details-section");

if (paymentOrderSummary) {
    const paymentSubtotalElement = paymentOrderSummary.querySelector(".summary-subtotal");
    const paymentShippingElement = paymentOrderSummary.querySelector(".summary-shipping");
    const paymentTaxesElement = paymentOrderSummary.querySelector(".summary-taxes");
    const paymentTotalElement = paymentOrderSummary.querySelector(".summary-total-amount");

    // Retrieve cart items
    const paymentCartItems = getCartItems();

    // Calculate product subtotal
    const paymentSubtotal = paymentCartItems.reduce((total, item) => {
        const product = products.find(
            product => product.id === item.productId
        );
        const model = product?.models[item.modelIndex];

        if (
            !model ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1
        ) {
            return total;
        }

        return total + model.price * item.quantity;
    }, 0);

    // Retrieve selected delivery option
    const selectedDelivery = localStorage.getItem("aotearoaDelivery");

    // Calculate shipping
    const standardShipping = paymentSubtotal >= 600 ? 0 : 7;

    const paymentShipping = selectedDelivery === "next-day"
        ? 20
        : standardShipping;

    // Calculate taxes on products only
    const paymentTaxes = paymentSubtotal * 15 / 115;

    // Calculate final total
    const paymentTotal = paymentSubtotal + paymentShipping;

    // Display order summary
    paymentSubtotalElement.textContent =
        `NZ$${paymentSubtotal.toFixed(2)}`;

    paymentShippingElement.textContent =
        `NZ$${paymentShipping.toFixed(2)}`;

    paymentTaxesElement.textContent =
        `NZ$${paymentTaxes.toFixed(2)}`;

    paymentTotalElement.textContent =
        `NZ$${paymentTotal.toFixed(2)}`;
}