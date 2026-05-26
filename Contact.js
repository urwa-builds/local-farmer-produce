// FAQ Toggle Functionality
        document.addEventListener('DOMContentLoaded', function() {
            const faqItems = document.querySelectorAll('.faq-item');
            
            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question');
                
                question.addEventListener('click', () => {
                    // Toggle active class on the clicked item
                    item.classList.toggle('active');
                    
                    // Close other open FAQ items
                    faqItems.forEach(otherItem => {
                        if (otherItem !== item && otherItem.classList.contains('active')) {
                            otherItem.classList.remove('active');
                        }
                    });
                });
            });
            
            // Contact form validation
            const contactForm = document.getElementById('contact-form');
            if (contactForm) {
                contactForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    let isValid = true;
                    
                    // Simple validation
                    const nameInput = document.getElementById('name');
                    const emailInput = document.getElementById('email');
                    const subjectInput = document.getElementById('subject');
                    const messageInput = document.getElementById('message');
                    
                    // Reset errors
                    document.querySelectorAll('.form-error').forEach(error => {
                        error.style.display = 'none';
                    });
                    
                    // Validate name
                    if (!nameInput.value.trim()) {
                        document.getElementById('name-error').style.display = 'block';
                        isValid = false;
                    }
                    
                    // Validate email
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailPattern.test(emailInput.value)) {
                        document.getElementById('email-error').style.display = 'block';
                        isValid = false;
                    }
                    
                    // Validate subject
                    if (!subjectInput.value.trim()) {
                        document.getElementById('subject-error').style.display = 'block';
                        isValid = false;
                    }
                    
                    // Validate message
                    if (!messageInput.value.trim()) {
                        document.getElementById('message-error').style.display = 'block';
                        isValid = false;
                    }
                    
                    if (isValid) {
                        // Show success notification
                        const notification = document.getElementById('notification');
                        notification.classList.add('show');
                        
                        // Hide notification after 3 seconds
                        setTimeout(() => {
                            notification.classList.remove('show');
                        }, 3000);
                        
                        // Reset form
                        contactForm.reset();
                    }
                });
            }
            
            // Mobile menu toggle
            const hamburger = document.querySelector('.hamburger');
            const navMenu = document.querySelector('.nav-menu');
            
            if (hamburger) {
                hamburger.addEventListener('click', () => {
                    navMenu.classList.toggle('active');
                });
            }
        });