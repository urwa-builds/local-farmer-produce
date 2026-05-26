document.addEventListener('DOMContentLoaded', function() {
            // Mobile menu toggle
            const hamburger = document.querySelector('.hamburger');
            const navMenu = document.querySelector('.nav-menu');
            
            if (hamburger) {
                hamburger.addEventListener('click', function() {
                    hamburger.classList.toggle('active');
                    navMenu.classList.toggle('active');
                });
            }
            
            // Close mobile menu when clicking on a link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
            
            // Navbar scroll effect
            window.addEventListener('scroll', function() {
                const navbar = document.querySelector('.navbar');
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });
            
            // Newsletter form validation
            const newsletterForm = document.querySelector('.newsletter-form');
            
            if (newsletterForm) {
                newsletterForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const emailInput = this.querySelector('input[type="email"]');
                    const email = emailInput.value.trim();
                    
                    if (!validateEmail(email)) {
                        alert('Please enter a valid email address.');
                        return;
                    }
                    
                    // Simulate subscription success
                    alert('Thank you for subscribing to our newsletter!');
                    emailInput.value = '';
                });
            }
            
            // Email validation function
            function validateEmail(email) {
                const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return re.test(email);
            }
            
            // Chatbox functionality
            const chatToggle = document.getElementById('chatToggle');
            const chatbox = document.getElementById('chatbox');
            const chatClose = document.getElementById('chatClose');
            const chatMessages = document.getElementById('chatMessages');
            const chatInput = document.getElementById('chatInput');
            const chatSend = document.getElementById('chatSend');
            
            chatToggle.addEventListener('click', function() {
                chatbox.style.display = 'flex';
            });
            
            chatClose.addEventListener('click', function() {
                chatbox.style.display = 'none';
            });
            
            chatSend.addEventListener('click', sendMessage);
            chatInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    sendMessage();
                }
            });
            
            function sendMessage() {
                const message = chatInput.value.trim();
                if (message) {
                    // Add user message
                    const userMessage = document.createElement('div');
                    userMessage.classList.add('message', 'message-user');
                    userMessage.textContent = message;
                    chatMessages.appendChild(userMessage);
                    
                    // Clear input
                    chatInput.value = '';
                    
                    // Scroll to bottom
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                    
                    // Simulate bot response after a delay
                    setTimeout(() => {
                        const botMessage = document.createElement('div');
                        botMessage.classList.add('message', 'message-bot');
                        botMessage.textContent = getBotResponse(message);
                        chatMessages.appendChild(botMessage);
                        
                        // Scroll to bottom
                        chatMessages.scrollTop = chatMessages.scrollHeight;
                    }, 1000);
                }
            }
            
            function getBotResponse(message) {
                const lowerMessage = message.toLowerCase();
                
                if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
                    return "Hello! How can I assist you with FreshFarm today?";
                } else if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
                    return "Our prices vary by product and season. Please check the marketplace for current pricing.";
                } else if (lowerMessage.includes('delivery') || lowerMessage.includes('shipping')) {
                    return "We offer delivery within 24 hours for orders placed before 2 PM. Delivery charges may apply based on location.";
                } else if (lowerMessage.includes('farm') || lowerMessage.includes('seller')) {
                    return "To become a seller on FreshFarm, please register as a farmer through our registration process.";
                } else if (lowerMessage.includes('organic') || lowerMessage.includes('quality')) {
                    return "All our products are sourced directly from local farmers who follow sustainable practices. We ensure the highest quality standards.";
                } else {
                    return "Thank you for your message. Our customer service team will get back to you shortly. Is there anything else I can help with?";
                }
            }
            
            // Read More functionality for feature cards
            const readMoreButtons = document.querySelectorAll('.read-more-btn');
            
            readMoreButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const featureCard = this.closest('.feature-card');
                    featureCard.classList.toggle('expanded');
                    
                    if (featureCard.classList.contains('expanded')) {
                        this.textContent = 'Read Less';
                    } else {
                        this.textContent = 'Read More';
                    }
                });
            });
            
            // Animate elements on scroll
            const animateOnScroll = function() {
                const elements = document.querySelectorAll('.step, .feature-card, .announcement-card, .benefit-card');
                
                elements.forEach(element => {
                    const elementPosition = element.getBoundingClientRect().top;
                    const screenPosition = window.innerHeight / 1.2;
                    
                    if (elementPosition < screenPosition) {
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                    }
                });
            };
            
            // Set initial state for animated elements
            const animatedElements = document.querySelectorAll('.step, .feature-card, .announcement-card, .benefit-card');
            animatedElements.forEach(element => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            });
            
            window.addEventListener('scroll', animateOnScroll);
            // Trigger once on load in case elements are already in view
            animateOnScroll();
        });