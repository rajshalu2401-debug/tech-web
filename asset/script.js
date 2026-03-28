document.querySelector('.search-btn').addEventListener('click', () => {
    const query = document.querySelector('.search-container input').value;
    if(query) {
        alert("Searching for: " + query);
    }
});

// Smooth scroll effect for nav links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        console.log("Navigating to:", e.target.innerText);
    });
});

// Simple interaction for the "Buy Now" buttons
const buyButtons = document.querySelectorAll('.buy-now');

buyButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const productName = e.target.closest('.product-card').querySelector('.name').innerText;
        alert(`${productName} has been added to your cart!`);
    });
});

// Search functionality placeholder
document.querySelector('.search-btn').addEventListener('click', () => {
    const input = document.querySelector('.search-container input').value;
    if(input) {
        console.log("Searching for category:", input);
    }
});


document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.service-card');
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.8;
        
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            
            if (cardTop < triggerBottom) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial styling for animation
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Run once on load
});

document.querySelector('.login-btn').addEventListener('click', function() {
    alert('Login feature coming soon!');
});

// Basic search functionality
const searchInput = document.querySelector('.search-bar input');
searchInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        alert('Searching for: ' + searchInput.value);
    }
});