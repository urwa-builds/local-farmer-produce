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

        // Sample announcements data - All dates from July 2025 and beyond
        const announcements = [
            {
                id: 1,
                title: "Summer Harvest Tips 2025",
                type: "tips",
                date: "July 15, 2025",
                description: "Learn the best practices for harvesting your summer crops to ensure maximum yield and quality. Proper timing and techniques can significantly improve your harvest.",
                image: "fruits.jpg",
                fullContent: "Summer 2025 is the peak season for many crops. Ensure you harvest in the early morning when temperatures are cooler to preserve freshness. Use sharp, clean tools to avoid damaging plants and spreading diseases. For tomatoes, harvest when they are fully colored but still firm. For leafy greens, cut about 2 inches above the soil to allow for regrowth."
            },
            {
                id: 2,
                title: "Apple Season is Here! 2025",
                type: "seasonal",
                date: "July 10, 2025",
                description: "Fresh apples are now in season! Visit our marketplace to order from local farmers. These crisp, juicy apples are perfect for snacking, baking, or making cider.",
                image: "apple.webp",
                fullContent: "Apple season 2025 typically runs from late July through October, depending on your region. This year's crop is particularly crisp and flavorful due to ideal growing conditions. Look for apples that are firm with smooth skin and no bruises. Store them in a cool, dark place to maintain freshness. Our local farmers have reported an excellent yield this season, with varieties including Fuji, Gala, and Honeycrisp available."
            },
            {
                id: 3,
                title: "Organic Farming Workshop 2025",
                type: "events",
                date: "August 5, 2025",
                description: "Join us for a free workshop on organic farming techniques this Saturday at the community center. Learn about natural pest control, composting, and soil health.",
                image: "farming.jpg",
                fullContent: "Our organic farming workshop will be held on August 17th, 2025 from 10 AM to 2 PM at the Green Valley Community Center. Expert farmers will cover topics including crop rotation, companion planting, natural fertilizers, and water conservation. There will be hands-on activities and plenty of time for Q&A. Registration is required as spaces are limited. Please bring a notebook, gloves, and a reusable water bottle."
            },
            {
                id: 4,
                title: "Water Conservation Methods 2025",
                type: "tips",
                date: "September 2, 2025",
                description: "With summer approaching, learn effective water conservation techniques for your farm. Drip irrigation and mulching can help reduce water usage significantly.",
                image: "water.jpg",
                fullContent: "Water conservation is crucial during the hot summer months of 2025. Consider installing a drip irrigation system that delivers water directly to plant roots, reducing evaporation. Mulching with straw, wood chips, or compost helps retain soil moisture and suppress weeds. Water early in the morning to minimize evaporation. Collect rainwater in barrels for irrigation purposes. Group plants with similar water needs together to maximize efficiency."
            },
            {
                id: 5,
                title: "Banana Harvest Now Available 2025",
                type: "seasonal",
                date: "July 22, 2025",
                description: "Fresh bananas are now available from local farms. Get them while they're perfectly ripe! Nothing beats the taste of freshly harvested bananas.",
                image: "banana.webp",
                fullContent: "Our local farmers have begun harvesting the 2025 banana crop. Fresh bananas are best eaten when they have a few brown spots, indicating perfect ripeness. Look for bunches with bright yellow skin and firm texture. To extend freshness, separate bananas from the bunch and store them at room temperature. Our farmers recommend trying the 'Cavendish' variety for exceptional sweetness and texture."
            },
            {
                id: 6,
                title: "Fall Planting Guide 2025",
                type: "tips",
                date: "October 15, 2025",
                description: "Plan your fall garden with our comprehensive planting guide. Learn which crops thrive in cooler temperatures and how to extend your growing season.",
                image: "calendar.jpg",
                fullContent: "Fall 2025 planting season is ideal for cool-weather crops like kale, spinach, carrots, and broccoli. These vegetables actually taste sweeter after a light frost. Start planting in late summer to early fall, depending on your region's first frost date. Use row covers or cold frames to extend the growing season. Proper soil preparation with compost will ensure your fall garden thrives. Consider planting garlic in October for harvest next summer."
            },
            {
                id: 7,
                title: "Farmers Market Festival 2025",
                type: "events",
                date: "November 8, 2025",
                description: "Join us for our annual Farmers Market Festival featuring local producers, cooking demonstrations, and family activities.",
                image: "festival.jpg",
                fullContent: "The 2025 FreshFarm Farmers Market Festival will be held on November 8th from 9 AM to 4 PM at the City Park. This year's festival features over 50 local vendors, live cooking demonstrations by renowned chefs, kids' activities, and live music. Don't miss the 'Best of Market' competition where local farmers showcase their premium produce. Admission is free, and parking is available at the adjacent parking garage."
            },
            {
                id: 8,
                title: "Grape Harvesting Techniques 2025",
                type: "tips",
                date: "August 20, 2025",
                description: "Maximize your grape harvest with these proven techniques. Learn when and how to harvest for the best flavor and yield.",
                image: "graps.jpg",
                fullContent: "Grape harvesting in 2025 requires careful timing for optimal sweetness. Harvest grapes when they are fully colored and taste sweet. Use sharp pruning shears to cut the clusters from the jam, being careful not to damage the grapes. Handle clusters gently to avoid bruising. For jam grapes, harvest in the early morning when temperatures are cool. Table grapes can be harvested throughout the day but should be refrigerated immediately to maintain freshness."
            }
        ];

        // Modal elements
        const modal = document.getElementById('announcement-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalDate = document.getElementById('modal-date');
        const modalImage = document.getElementById('modal-image');
        const modalFullContent = document.getElementById('modal-full-content');
        const closeModal = document.getElementById('close-modal');

        // Function to render announcements based on filter
        function renderAnnouncements(filter = 'all') {
            const announcementsGrid = document.getElementById('announcements-grid');
            announcementsGrid.innerHTML = '';
            
            // Filter announcements based on selected filter
            const filteredAnnouncements = filter === 'all' 
                ? announcements 
                : announcements.filter(announcement => announcement.type === filter);
            
            if (filteredAnnouncements.length === 0) {
                announcementsGrid.innerHTML = '<p>No announcements found for the selected category.</p>';
                return;
            }
            
            // Create announcement cards
            filteredAnnouncements.forEach(announcement => {
                const card = document.createElement('div');
                card.className = 'announcement-card';
                card.innerHTML = `
                    <div class="announcement-image">
                        <img src="${announcement.image}" alt="${announcement.title}">
                        <span class="announcement-type">${announcement.type.charAt(0).toUpperCase() + announcement.type.slice(1)}</span>
                    </div>
                    <div class="announcement-content">
                        <h3 class="announcement-title">${announcement.title}</h3>
                        <span class="announcement-date">${announcement.date}</span>
                        <p class="announcement-description">${announcement.description}</p>
                        <a href="#" class="read-more" data-id="${announcement.id}">Read More</a>
                    </div>
                `;
                announcementsGrid.appendChild(card);
            });
            
            // Add event listeners to "Read More" links
            document.querySelectorAll('.read-more').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const announcementId = parseInt(this.getAttribute('data-id'));
                    openAnnouncementModal(announcementId);
                });
            });
        }
        
        // Function to open announcement modal
        function openAnnouncementModal(id) {
            const announcement = announcements.find(a => a.id === id);
            if (announcement) {
                modalTitle.textContent = announcement.title;
                modalDate.textContent = announcement.date;
                modalImage.src = announcement.image;
                modalImage.alt = announcement.title;
                modalFullContent.textContent = announcement.fullContent;
                modal.style.display = 'flex';
            }
        }
        
        // Close modal when clicking the X
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        // Close modal when clicking outside the content
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
        
        // Filter buttons functionality
        document.querySelectorAll('.filter-btn').forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Get filter value and render announcements
                const filter = this.getAttribute('data-filter');
                renderAnnouncements(filter);
            });
        });
        
        // Newsletter form submission
        document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input').value;
            alert("Thank you for subscribing with ${email}! You'll receive our updates soon.");
            this.reset();
        });
        
        // Initialize the page with all announcements
        document.addEventListener('DOMContentLoaded', () => {
            renderAnnouncements();
        });