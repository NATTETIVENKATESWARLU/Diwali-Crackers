        // Simple JavaScript for interactive elements
        document.addEventListener('DOMContentLoaded', function() {
            // Add to Cart functionality
            const buyButtons = document.querySelectorAll('.buy-button');
            buyButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const productName = this.parentElement.querySelector('.product-name').textContent;
                    alert(`Added ${productName} to your cart!`);
                });
            });
            
            // CTA Button functionality
            const ctaButton = document.querySelector('.cta-button');
            ctaButton.addEventListener('click', function() {
                document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            });
            
            // Navigation smooth scrolling
            const navLinks = document.querySelectorAll('nav a');
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    if(targetId !== '#') {
                        document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
                    }
                });
            });
        });
