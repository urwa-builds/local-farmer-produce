// Enhanced product data with more items and prices in rupees
        const products = [
            {
                id: 1,
                name: "Organic Apples",
                category: "fruits",
                price: "350/kg",
                description: "Freshly picked organic apples from Green Valley Farms. Sweet and crisp.",
                image: "apple.webp",
                rating: 4.5,
                isOrganic: true
            },
            {
                id: 2,
                name: "Tomatoes",
                category: "vegetables",
                price: "60/kg",
                description: "Sweet and juicy tomatoes from Sunny Acres Farm. Perfect for salads and sauces.",
                image: "tomatos.jpg",
                rating: 4.2,
                isOrganic: false
            },
            {
                id: 3,
                name: "Organic Milk",
                category: "dairy",
                price: "₹90/liter",
                description: "Fresh organic milk from grass-fed cows at Dairy Meadows. Rich and creamy.",
                image: "milk.jpg",
                rating: 4.7,
                isOrganic: true
            },
            {
                id: 4,
                name: "Whole Wheat Bread",
                category: "grains",
                price: "80/loaf",
                description: "Freshly baked whole wheat bread from local bakery. Healthy and delicious.",
                image: "bread.jpg",
                rating: 4.3,
                isOrganic: false
            },
            {
                id: 5,
                name: "Organic Carrots",
                category: "vegetables",
                price: "70/kg",
                description: "Fresh organic carrots from Green Gardens. Sweet and crunchy.",
                image: "carrots.jpg",
                rating: 4.0,
                isOrganic: true
            },
            {
                id: 6,
                name: "Free Range Eggs",
                category: "dairy",
                price: "120/dozen",
                description: "Farm fresh free range eggs from happy chickens. Rich in flavor and nutrients.",
                image: "egg.jpg",
                rating: 4.8,
                isOrganic: false
            },
            {
                id: 7,
                name: "Organic Strawberries",
                category: "fruits",
                price: "600/kg",
                description: "Sweet organic strawberries from Berry Fields. Perfect for desserts and snacks.",
                image: "straberry.jpg",
                rating: 4.6,
                isOrganic: true
            },
            {
                id: 8,
                name: "Organic Quinoa",
                category: "grains",
                price: "450/kg",
                description: "High-quality organic quinoa from Andean Farms. Nutritious and gluten-free.",
                image: "Quinoa.webp",
                rating: 4.4,
                isOrganic: true
            },
            {
                id: 9,
                name: "Bananas",
                category: "fruits",
                price: "50/kg",
                description: "Fresh yellow bananas from Tropical Farms. Perfect for smoothies and snacks.",
                image: "banana.webp",
                rating: 4.1,
                isOrganic: false
            },
            {
                id: 10,
                name: "Spinach",
                category: "vegetables",
                price: "40/bunch",
                description: "Fresh green spinach packed with nutrients. Great for salads and cooking.",
                image: "Spinach.jpg",
                rating: 4.3,
                isOrganic: false
            },
            {
                id: 11,
                name: "Desi ghee",
                category: "dairy",
                price: "300/kg",
                description: "Fresh homemade desi ghee. Soft and perfect for dishes.",
                image: "desi ghee.jpg",
                rating: 4.5,
                isOrganic: false
            },
            {
                id: 12,
                name: "Basmati Rice",
                category: "grains",
                price: "300/kg",
                description: "Premium quality basmati rice with long grains and aromatic fragrance.",
                image: "Rice.jpg",
                rating: 4.7,
                isOrganic: false
            }
        ];

        // Function to load seller products from localStorage
        function loadSellerProducts() {
            const sellerProducts = JSON.parse(localStorage.getItem('sellerProducts')) || [];
            return sellerProducts;
        }

        // Function to display products
        function displayProducts(productsToDisplay) {
            const productsGrid = document.getElementById('products-grid');
            
            if (productsToDisplay.length === 0) {
                productsGrid.innerHTML = '<div class="no-results">No products found matching your criteria.</div>';
                return;
            }
            
            productsGrid.innerHTML = productsToDisplay.map(product => `
                <div class="product-card" data-category="${product.category}">
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}">
                        <span class="product-category">${product.category}</span>
                    </div>
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <p class="product-price">${product.price}</p>
                        <div class="product-meta">
                            <div class="product-rating">
                                ${generateStarRating(product.rating)}
                                <span>${product.rating}</span>
                            </div>
                            <button class="add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-image="${product.image}">
                                <i class="fas fa-shopping-cart"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
            
            // Add event listeners to Add to Cart buttons
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', addToCart);
            });
        }

        // Function to generate star rating HTML
        function generateStarRating(rating) {
            let stars = '';
            const fullStars = Math.floor(rating);
            const hasHalfStar = rating % 1 !== 0;
            
            for (let i = 0; i < fullStars; i++) {
                stars += '<i class="fas fa-star"></i>';
            }
            
            if (hasHalfStar) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            }
            
            const emptyStars = 5 - Math.ceil(rating);
            for (let i = 0; i < emptyStars; i++) {
                stars += '<i class="far fa-star"></i>';
            }
            
            return stars;
        }

        // Function to add product to cart
        function addToCart(event) {
            const button = event.currentTarget;
            const product = {
                id: button.getAttribute('data-id'),
                name: button.getAttribute('data-name'),
                price: button.getAttribute('data-price'),
                image: button.getAttribute('data-image')
            };
            
            // Get current cart from localStorage
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            
            // Check if product already exists in cart
            const existingProductIndex = cart.findIndex(item => item.id === product.id);
            
            if (existingProductIndex !== -1) {
                // If product exists, increase quantity
                cart[existingProductIndex].quantity = (cart[existingProductIndex].quantity || 1) + 1;
            } else {
                // If product doesn't exist, add it with quantity 1
                product.quantity = 1;
                cart.push(product);
            }
            
            // Save updated cart to localStorage
            localStorage.setItem('cart', JSON.stringify(cart));
            
            // Show notification
            showCartNotification();
        }

        // Function to show cart notification
        function showCartNotification() {
            const notification = document.getElementById('cart-notification');
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }

        // Function to filter products based on category and search
        function filterProducts() {
            const activeCategory = document.querySelector('.category-btn.active').getAttribute('data-category');
            const searchTerm = document.getElementById('search-input').value.toLowerCase();
            
            // Combine default products with seller products
            const sellerProducts = loadSellerProducts();
            const allProducts = [...products, ...sellerProducts];
            
            let filteredProducts = allProducts;
            
            // Filter by category
            if (activeCategory !== 'all') {
                if (activeCategory === 'organic') {
                    filteredProducts = allProducts.filter(product => product.isOrganic);
                } else {
                    filteredProducts = allProducts.filter(product => product.category === activeCategory);
                }
            }
            
            // Filter by search term
            if (searchTerm) {
                filteredProducts = filteredProducts.filter(product => 
                    product.name.toLowerCase().includes(searchTerm) || 
                    product.description.toLowerCase().includes(searchTerm)
                );
            }
            
            displayProducts(filteredProducts);
        }

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            // Display all products initially
            const sellerProducts = loadSellerProducts();
            const allProducts = [...products, ...sellerProducts];
            displayProducts(allProducts);
            
            // Add event listeners to category buttons
            document.querySelectorAll('.category-btn').forEach(button => {
                button.addEventListener('click', function() {
                    document.querySelector('.category-btn.active').classList.remove('active');
                    this.classList.add('active');
                    filterProducts();
                });
            });
            
            // Add event listener to search button
            document.getElementById('search-btn').addEventListener('click', filterProducts);
            
            // Add event listener to search input for Enter key
            document.getElementById('search-input').addEventListener('keyup', function(event) {
                if (event.key === 'Enter') {
                    filterProducts();
                }
            });
            
            // Hamburger menu functionality
            const hamburger = document.querySelector('.hamburger');
            const navMenu = document.querySelector('.nav-menu');
            
            hamburger.addEventListener('click', function() {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
            
            // Close mobile menu when clicking on a link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', function() {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
        });
        