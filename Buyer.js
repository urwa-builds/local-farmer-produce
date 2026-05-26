// DOM elements
        const cartItemsContainer = document.getElementById('cart-items-container');
        const cartCount = document.getElementById('cart-count');
        const subtotalElement = document.getElementById('subtotal');
        const shippingElement = document.getElementById('shipping');
        const taxElement = document.getElementById('tax');
        const totalElement = document.getElementById('total');
        const checkoutBtn = document.getElementById('checkout-btn');
        const paymentMethods = document.querySelectorAll('.payment-method');
        const paymentDetails = document.getElementById('payment-details');

        // Get cart from localStorage
        let cart = JSON.parse(localStorage.getItem('freshFarmCart')) || [];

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

        // Format currency
        function formatCurrency(amount) {
            return '$' + amount.toFixed(2);
        }

        // Update cart count
        function updateCartCount() {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
        }

        // Calculate and update order summary
        function updateOrderSummary() {
            const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
            const shipping = subtotal > 0 ? (subtotal > 50 ? 0 : 5.99) : 0; // Free shipping for orders over $50
            const tax = subtotal * 0.08; // 8% tax
            const total = subtotal + shipping + tax;
            
            subtotalElement.textContent = formatCurrency(subtotal);
            shippingElement.textContent = shipping === 0 ? 'FREE' : formatCurrency(shipping);
            taxElement.textContent = formatCurrency(tax);
            totalElement.textContent = formatCurrency(total);
        }

        // Render cart items
        function renderCartItems() {
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = `
                    <div class="empty-cart">
                        <i class="fas fa-shopping-cart"></i>
                        <p>Your cart is empty</p>
                        <a href="marketplace.html" class="continue-shopping">Continue Shopping</a>
                    </div>
                `;
                return;
            }
            
            cartItemsContainer.innerHTML = '';
            
            cart.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h3 class="cart-item-name">${item.name}</h3>
                        <p class="cart-item-price">${formatCurrency(item.price)}/${item.unit || 'item'}</p>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                            <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
                            <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                        </div>
                        <button class="cart-item-remove" onclick="removeItem(${item.id})">Remove</button>
                    </div>
                    <div class="cart-item-total">
                        <strong>${formatCurrency(item.price * item.quantity)}</strong>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItem);
            });
        }

        // Increase item quantity
        function increaseQuantity(id) {
            const item = cart.find(item => item.id === id);
            if (item) {
                item.quantity++;
                localStorage.setItem('freshFarmCart', JSON.stringify(cart));
                updateCartCount();
                renderCartItems();
                updateOrderSummary();
            }
        }

        // Decrease item quantity
        function decreaseQuantity(id) {
            const item = cart.find(item => item.id === id);
            if (item && item.quantity > 1) {
                item.quantity--;
                localStorage.setItem('freshFarmCart', JSON.stringify(cart));
                updateCartCount();
                renderCartItems();
                updateOrderSummary();
            }
        }

        // Update item quantity
        function updateQuantity(id, quantity) {
            const item = cart.find(item => item.id === id);
            if (item && quantity > 0) {
                item.quantity = parseInt(quantity);
                localStorage.setItem('freshFarmCart', JSON.stringify(cart));
                updateCartCount();
                renderCartItems();
                updateOrderSummary();
            } else if (item && quantity <= 0) {
                removeItem(id);
            }
        }

        // Remove item from cart
        function removeItem(id) {
            cart = cart.filter(item => item.id !== id);
            localStorage.setItem('freshFarmCart', JSON.stringify(cart));
            updateCartCount();
            renderCartItems();
            updateOrderSummary();
        }

        // Show payment details based on selected method
        function showPaymentDetails(method) {
            paymentDetails.innerHTML = '';
            
            if (method === 'credit-card') {
                paymentDetails.innerHTML = `
                    <h3>Credit/Debit Card Details</h3>
                    <form class="payment-form">
                        <div class="form-group">
                            <label for="card-number">Card Number</label>
                            <input type="text" id="card-number" placeholder="1234 5678 9012 3456" required>
                        </div>
                        <div class="form-group">
                            <label for="card-name">Name on Card</label>
                            <input type="text" id="card-name" placeholder="John Doe" required>
                        </div>
                        <div style="display: flex; gap: 15px;">
                            <div class="form-group" style="flex: 1;">
                                <label for="expiry-date">Expiry Date</label>
                                <input type="text" id="expiry-date" placeholder="MM/YY" required>
                            </div>
                            <div class="form-group" style="flex: 1;">
                                <label for="cvv">CVV</label>
                                <input type="text" id="cvv" placeholder="123" required>
                            </div>
                        </div>
                    </form>
                `;
            } else if (method === 'jazzcash') {
                paymentDetails.innerHTML = `
                    <h3>JazzCash Payment</h3>
                    <form class="payment-form">
                        <div class="form-group">
                            <label for="jazzcash-number">JazzCash Mobile Number</label>
                            <input type="text" id="jazzcash-number" placeholder="0300 1234567" required>
                        </div>
                        <div class="form-group">
                            <label for="jazzcash-pin">PIN Code</label>
                            <input type="password" id="jazzcash-pin" placeholder="Enter your PIN" required>
                        </div>
                        <p>You will receive a confirmation message on your mobile number.</p>
                    </form>
                `;
            } else if (method === 'easypaisa') {
                paymentDetails.innerHTML = `
                    <h3>EasyPaisa Payment</h3>
                    <form class="payment-form">
                        <div class="form-group">
                            <label for="easypaisa-number">EasyPaisa Mobile Number</label>
                            <input type="text" id="easypaisa-number" placeholder="0300 1234567" required>
                        </div>
                        <div class="form-group">
                            <label for="easypaisa-pin">PIN Code</label>
                            <input type="password" id="easypaisa-pin" placeholder="Enter your PIN" required>
                        </div>
                        <p>You will receive a confirmation message on your mobile number.</p>
                    </form>
                `;
            } else if (method === 'cash') {
                paymentDetails.innerHTML = `
                    <h3>Cash on Delivery</h3>
                    <p>You will pay with cash when your order is delivered.</p>
                    <p>Please have the exact amount ready for the delivery person.</p>
                    <p>Total amount to pay: <strong id="cash-total">${totalElement.textContent}</strong></p>
                `;
            }
            
            paymentDetails.classList.add('active');
        }

        // Initialize page
        function init() {
            updateCartCount();
            renderCartItems();
            updateOrderSummary();
            
            // Add event listeners to payment methods
            paymentMethods.forEach(method => {
                method.addEventListener('click', () => {
                    paymentMethods.forEach(m => m.classList.remove('selected'));
                    method.classList.add('selected');
                    
                    const methodName = method.getAttribute('data-method');
                    showPaymentDetails(methodName);
                });
            });
            
            // Checkout button event
            checkoutBtn.addEventListener('click', () => {
                if (cart.length === 0) {
                    alert('Your cart is empty. Please add items before proceeding to checkout.');
                    return;
                }
                
                const selectedMethod = document.querySelector('.payment-method.selected');
                if (!selectedMethod) {
                    alert('Please select a payment method.');
                    return;
                }
                
                const methodName = selectedMethod.getAttribute('data-method');
                
                // Validate payment form if applicable
                if (methodName !== 'cash') {
                    const form = document.querySelector('.payment-form');
                    if (form) {
                        const inputs = form.querySelectorAll('input[required]');
                        let isValid = true;
                        
                        inputs.forEach(input => {
                            if (!input.value.trim()) {
                                isValid = false;
                                input.style.borderColor = 'red';
                            } else {
                                input.style.borderColor = '';
                            }
                        });
                        
                        if (!isValid) {
                            alert('Please fill in all required payment details.');
                            return;
                        }
                    }
                }
                
                // In a real application, you would process the payment here
                alert("Order placed successfully! Payment method: ${methodName}. Total: ${totalElement.textContent}");
                
                // Clear cart after successful order
                cart = [];
                localStorage.setItem('freshFarmCart', JSON.stringify(cart));
                updateCartCount();
                renderCartItems();
                updateOrderSummary();
                
                // Reset payment selection
                paymentMethods.forEach(m => m.classList.remove('selected'));
                paymentDetails.classList.remove('active');
                paymentDetails.innerHTML = '';
            });
        }

        // Initialize when page loads
        document.addEventListener('DOMContentLoaded', init);