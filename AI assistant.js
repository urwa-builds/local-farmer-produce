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

        // AI Chat functionality
        const chatForm = document.getElementById('chatForm');
        const chatInput = document.getElementById('chatInput');
        const chatHistory = document.getElementById('chatHistory');

        // Sample responses for different types of questions
        const responses = {
            "soil": "Clay soil retains water well but can be heavy. Consider adding organic matter like compost to improve drainage. Good crops for clay soil include beans, broccoli, cabbage, and potatoes.",
            "tomato": "Tomato plants need consistent watering. Water deeply 2-3 times per week, depending on weather conditions. Avoid wetting the leaves to prevent diseases.",
            "wheat": "In northern regions, winter wheat is typically planted in September-October for harvest the following July. Spring wheat is planted in March-April for harvest in August-September.",
            "pest": "For organic pest control, try companion planting (marigolds repel many pests), neem oil sprays, introducing beneficial insects like ladybugs, and using physical barriers.",
            "fertilizer": "Organic fertilizers include compost, manure, bone meal, and fish emulsion. The best choice depends on your soil needs and the crops you're growing.",
            "marketplace": "To list products on FreshFarm, create a seller account, add your farm details, and then you can create listings with photos, descriptions, and prices.",
            "default": "I'm here to help with farming and marketplace questions. Could you please provide more specific details about your query?"
        };

        // Function to simulate API call to ChatGPT
        function getAIResponse(question) {
            // In a real implementation, this would call the ChatGPT API
            // For this demo, we'll use predefined responses based on keywords
            
            // Simulate API delay
            return new Promise(resolve => {
                setTimeout(() => {
                    let response = responses.default;
                    
                    // Check for keywords in the question
                    const lowerQuestion = question.toLowerCase();
                    
                    if (lowerQuestion.includes('soil') || lowerQuestion.includes('clay')) {
                        response = responses.soil;
                    } else if (lowerQuestion.includes('tomato') || lowerQuestion.includes('water')) {
                        response = responses.tomato;
                    } else if (lowerQuestion.includes('wheat') || lowerQuestion.includes('plant')) {
                        response = responses.wheat;
                    } else if (lowerQuestion.includes('pest') || lowerQuestion.includes('insect')) {
                        response = responses.pest;
                    } else if (lowerQuestion.includes('fertilizer') || lowerQuestion.includes('nutrient')) {
                        response = responses.fertilizer;
                    } else if (lowerQuestion.includes('market') || lowerQuestion.includes('sell')) {
                        response = responses.marketplace;
                    }
                    
                    resolve(response);
                }, 1500); // Simulate API delay
            });
        }

        // Function to add a message to the chat
        function addMessage(content, isUser) {
            const messageDiv = document.createElement('div');
            messageDiv.className = "message ${isUser ? 'user' : 'assistant'}";
            
            const iconDiv = document.createElement('div');
            iconDiv.className = 'message-icon';
            iconDiv.innerHTML = isUser ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';
            
            const contentDiv = document.createElement('div');
            contentDiv.className = 'message-content';
            contentDiv.textContent = content;
            
            if (isUser) {
                messageDiv.appendChild(contentDiv);
                messageDiv.appendChild(iconDiv);
            } else {
                messageDiv.appendChild(iconDiv);
                messageDiv.appendChild(contentDiv);
            }
            
            chatHistory.appendChild(messageDiv);
            chatHistory.scrollTop = chatHistory.scrollHeight;
        }

        // Function to show typing indicator
        function showTypingIndicator() {
            const typingDiv = document.createElement('div');
            typingDiv.className = 'typing-indicator assistant';
            typingDiv.id = 'typingIndicator';
            
            const iconDiv = document.createElement('div');
            iconDiv.className = 'message-icon';
            iconDiv.innerHTML = '<i class="fas fa-robot"></i>';
            
            const contentDiv = document.createElement('div');
            contentDiv.className = 'message-content';
            
            const dotsDiv = document.createElement('div');
            dotsDiv.className = 'typing-dots';
            for (let i = 0; i < 3; i++) {
                const dot = document.createElement('div');
                dot.className = 'typing-dot';
                dotsDiv.appendChild(dot);
            }
            
            contentDiv.appendChild(dotsDiv);
            typingDiv.appendChild(iconDiv);
            typingDiv.appendChild(contentDiv);
            
            chatHistory.appendChild(typingDiv);
            chatHistory.scrollTop = chatHistory.scrollHeight;
        }

        // Function to hide typing indicator
        function hideTypingIndicator() {
            const typingIndicator = document.getElementById('typingIndicator');
            if (typingIndicator) {
                typingIndicator.remove();
            }
        }

        // Handle form submission
        chatForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const question = chatInput.value.trim();
            if (!question) return;
            
            // Add user message
            addMessage(question, true);
            
            // Clear input
            chatInput.value = '';
            
            // Show typing indicator
            showTypingIndicator();
            
            // Get AI response
            const response = await getAIResponse(question);
            
            // Hide typing indicator
            hideTypingIndicator();
            
            // Add AI response
            addMessage(response, false);
        });

        // Suggested questions
        document.querySelectorAll('.suggested-question').forEach(question => {
            question.addEventListener('click', () => {
                const questionText = question.getAttribute('data-question');
                chatInput.value = questionText;
                chatInput.focus();
            });
        });