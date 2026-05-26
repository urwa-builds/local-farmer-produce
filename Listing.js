
// Mobile menu toggle
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }));
        
        // Product management functionality
        document.addEventListener('DOMContentLoaded', function() {
            const productForm = document.getElementById('product-form');
            const listingsGrid = document.getElementById('listings-grid');
            const noListings = document.getElementById('no-listings');
            const notification = document.getElementById('notification');
            const searchInput = document.getElementById('search-input');
            const filterBtns = document.querySelectorAll('.filter-btn');
            const imageUrlInput = document.getElementById('product-image-url');
            const imageFileInput = document.getElementById('product-image-file');
            const imagePreview = document.getElementById('image-preview');
            
            let products = JSON.parse(localStorage.getItem('freshfarmProducts')) || [];
            let currentFilter = 'all';
            
            // Initialize the page
            renderProducts();
            updateMarketplaceProducts();
            
            // Image preview functionality
            imageUrlInput.addEventListener('input', updateImagePreview);
            imageFileInput.addEventListener('change', handleImageUpload);
            
            function updateImagePreview() {
                const url = imageUrlInput.value.trim();
                if (url) {
                    imagePreview.innerHTML = `<img src="${url}" alt="Product Preview">`;
                } else {
                    resetImagePreview();
                }
            }
            
            function handleImageUpload(event) {
                const file = event.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        imagePreview.innerHTML = `<img src="${e.target.result}" alt="Product Preview">`;
                    };
                    reader.readAsDataURL(file);
                } else {
                    resetImagePreview();
                }
            }
            
            function resetImagePreview() {
                imagePreview.innerHTML = `
                    <div class="upload-placeholder">
                        <i class="fas fa-image"></i>
                        <p>Image Preview</p>
                    </div>
                `;
            }
            
            // Form submission
            productForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                if (validateForm()) {
                    const product = {
                        id: Date.now(),
                        name: document.getElementById('product-name').value,
                        category: document.getElementById('product-category').value,
                        price: parseFloat(document.getElementById('product-price').value),
                        description: document.getElementById('product-description').value,
                        organic: document.getElementById('product-organic').checked,
                        image: getProductImage()
                    };
                    
                    products.push(product);
                    localStorage.setItem('freshfarmProducts', JSON.stringify(products));
                    
                    showNotification('Product added successfully!');
                    productForm.reset();
                    resetImagePreview();
                    renderProducts();
                    updateMarketplaceProducts();
                }
            });
            
            function getProductImage() {
                // Check if URL is provided
                const url = imageUrlInput.value.trim();
                if (url) return url;
                
                // Check if file is uploaded
                const file = imageFileInput.files[0];
                if (file) {
                    return URL.createObjectURL(file);
                }
                
                return '';
            }
            
            function validateForm() {
                let isValid = true;
                const name = document.getElementById('product-name').value.trim();
                const category = document.getElementById('product-category').value;
                const price = document.getElementById('product-price').value;
                const description = document.getElementById('product-description').value.trim();
                const imageUrl = imageUrlInput.value.trim();
                const imageFile = imageFileInput.files[0];
                
                // Reset errors
                document.querySelectorAll('.form-error').forEach(error => {
                    error.style.display = 'none';
                });
                
                // Validate name
                if (!name) {
                    document.getElementById('name-error').style.display = 'block';
                    isValid = false;
                }
                
                // Validate category
                if (!category) {
                    document.getElementById('category-error').style.display = 'block';
                    isValid = false;
                }
                
                // Validate price
                if (!price || parseFloat(price) <= 0) {
                    document.getElementById('price-error').style.display = 'block';
                    isValid = false;
                }
                
                // Validate description
                if (!description) {
                    document.getElementById('description-error').style.display = 'block';
                    isValid = false;
                }
                
                // Validate image
                if (!imageUrl && !imageFile) {
                    document.getElementById('image-error').style.display = 'block';
                    isValid = false;
                }
                
                return isValid;
            }
            
            function renderProducts() {
                if (products.length === 0) {
                    noListings.style.display = 'block';
                    listingsGrid.innerHTML = '';
                    listingsGrid.appendChild(noListings);
                    return;
                }
                
                noListings.style.display = 'none';
                
                let filteredProducts = products;
                
                // Apply filter
                if (currentFilter !== 'all') {
                    filteredProducts = products.filter(product => 
                        product.category === currentFilter || 
                        (currentFilter === 'organic' && product.organic)
                    );
                }
                
                // Apply search
                const searchTerm = searchInput.value.toLowerCase();
                if (searchTerm) {
                    filteredProducts = filteredProducts.filter(product => 
                        product.name.toLowerCase().includes(searchTerm) ||
                        product.description.toLowerCase().includes(searchTerm)
                    );
                }
                
                if (filteredProducts.length === 0) {
                    listingsGrid.innerHTML = `
                        <div class="no-listings">
                            <i class="fas fa-search"></i>
                            <p>No products found matching your criteria.</p>
                        </div>
                    `;
                    return;
                }
                
                listingsGrid.innerHTML = filteredProducts.map(product => `
                    <div class="listing-item" data-id="${product.id}">
                        <img src="${product.image || 'https://via.placeholder.com/120'}" alt="${product.name}" class="listing-image">
                        <div class="listing-details">
                            <h3 class="listing-name">${product.name}</h3>
                            <span class="listing-category">${product.category}</span>
                            ${product.organic ? '<span class="listing-category" style="background-color: #E8F5E9; color: #2E7D32;">Organic</span>' : ''}
                            <div class="listing-price">$${product.price.toFixed(2)}</div>
                            <p class="listing-description">${product.description}</p>
                            <div class="listing-actions">
                                <button class="btn-edit" onclick="editProduct(${product.id})">Edit</button>
                                <button class="btn-delete" onclick="deleteProduct(${product.id})">Delete</button>
                            </div>
                        </div>
                    </div>
                `).join('');
            }
            
            function updateMarketplaceProducts() {
                // This function would update the marketplace page with the new products
                // Since we can't directly modify marketplace.html from here, we're storing
                // the products in localStorage which marketplace.html can access
                localStorage.setItem('freshfarmProducts', JSON.stringify(products));
            }
            
            // Search functionality
            searchInput.addEventListener('input', renderProducts);
            
            // Filter functionality
            filterBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    filterBtns.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    currentFilter = this.getAttribute('data-filter');
                    renderProducts();
                });
            });
            
            function showNotification(message) {
                notification.textContent = message;
                notification.classList.add('show');
                
                setTimeout(() => {
                    notification.classList.remove('show');
                }, 3000);
            }
            
            // Make functions globally available for the onclick handlers
            window.editProduct = function(id) {
                const product = products.find(p => p.id === id);
                if (product) {
                    document.getElementById('product-name').value = product.name;
                    document.getElementById('product-category').value = product.category;
                    document.getElementById('product-price').value = product.price;
                    document.getElementById('product-description').value = product.description;
                    document.getElementById('product-organic').checked = product.organic;
                    
                    if (product.image) {
                        imageUrlInput.value = product.image;
                        updateImagePreview();
                    }
                    
                    // Remove the product being edited
                    products = products.filter(p => p.id !== id);
                    localStorage.setItem('freshfarmProducts', JSON.stringify(products));
                    renderProducts();
                    updateMarketplaceProducts();
                    
                    showNotification('Product loaded for editing');
                }
            };
            
            window.deleteProduct = function(id) {
                if (confirm('Are you sure you want to delete this product?')) {
                    products = products.filter(p => p.id !== id);
                    localStorage.setItem('freshfarmProducts', JSON.stringify(products));
                    renderProducts();
                    updateMarketplaceProducts();
                    showNotification('Product deleted successfully');
                }
            };
        });