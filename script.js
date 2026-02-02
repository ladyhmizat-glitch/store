// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Close menu when clicking on a link
const navLinks = document.querySelectorAll('.nav a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.backgroundColor = '#ffffff';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Form Handling with CSV Export
const orderForm = document.getElementById('orderForm');
const modal = document.getElementById('successModal');
const closeModal = document.querySelector('.close');

// Function to convert data to CSV format
function convertToCSV(data) {
    const headers = ['Date', 'Nom Complet', 'Téléphone', 'Ville', 'Adresse', 'Produit(s)', 'Quantité'];
    const csvRows = [];
    
    // Add headers
    csvRows.push(headers.join(','));
    
    // Add data row
    const values = [
        data.date,
        `"${data.nom}"`,
        data.telephone,
        `"${data.ville}"`,
        `"${data.adresse}"`,
        `"${data.produit}"`,
        data.quantite
    ];
    csvRows.push(values.join(','));
    
    return csvRows.join('\n');
}

// Function to download CSV file
function downloadCSV(csvContent, filename) {
    // Add BOM for proper UTF-8 encoding in Excel
    const BOM = '\uFEFF';
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Function to append to existing CSV or create new one
function saveOrderToCSV(orderData) {
    const now = new Date();
    const dateStr = now.toLocaleDateString('fr-FR');
    const timeStr = now.toLocaleTimeString('fr-FR');
    const timestamp = now.getTime();
    
    // Add date to order data
    orderData.date = `${dateStr} ${timeStr}`;
    
    // Create filename with timestamp
    const filename = `commande_paradopamine_${timestamp}.csv`;
    
    // Convert to CSV
    const csvContent = convertToCSV(orderData);
    
    // Download the file
    downloadCSV(csvContent, filename);
    
    // Also save to localStorage for backup
    saveToLocalStorage(orderData);
}

// Save to localStorage as backup
function saveToLocalStorage(orderData) {
    let orders = JSON.parse(localStorage.getItem('paradopamine_orders') || '[]');
    orders.push(orderData);
    localStorage.setItem('paradopamine_orders', JSON.stringify(orders));
}

// Export all orders from localStorage
function exportAllOrders() {
    const orders = JSON.parse(localStorage.getItem('paradopamine_orders') || '[]');
    
    if (orders.length === 0) {
        alert('Aucune commande à exporter');
        return;
    }
    
    const headers = ['Date', 'Nom Complet', 'Téléphone', 'Ville', 'Adresse', 'Produit(s)', 'Quantité'];
    const csvRows = [];
    
    // Add headers
    csvRows.push(headers.join(','));
    
    // Add all orders
    orders.forEach(order => {
        const values = [
            order.date,
            `"${order.nom}"`,
            order.telephone,
            `"${order.ville}"`,
            `"${order.adresse}"`,
            `"${order.produit}"`,
            order.quantite
        ];
        csvRows.push(values.join(','));
    });
    
    const csvContent = csvRows.join('\n');
    const filename = `toutes_commandes_paradopamine_${Date.now()}.csv`;
    
    downloadCSV(csvContent, filename);
}

// Form submission
orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        nom: document.getElementById('nom').value.trim(),
        telephone: document.getElementById('telephone').value.trim(),
        ville: document.getElementById('ville').value.trim(),
        adresse: document.getElementById('adresse').value.trim(),
        produit: document.getElementById('produit').value.trim(),
        quantite: document.getElementById('quantite').value
    };
    
    // Validate form
    if (!formData.nom || !formData.telephone || !formData.ville || !formData.adresse || !formData.produit) {
        alert('Veuillez remplir tous les champs obligatoires');
        return;
    }
    
    // Save order to CSV
    saveOrderToCSV(formData);
    
    // Show success modal
    modal.style.display = 'block';
    
    // Reset form
    orderForm.reset();
    
    // Auto close modal after 5 seconds
    setTimeout(() => {
        modal.style.display = 'none';
    }, 5000);
});

// Close modal
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.brand-card, .product-card, .order-info, .order-form, .contact-item');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Add keyboard shortcut for exporting all orders (Ctrl+Shift+E)
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'E') {
        e.preventDefault();
        exportAllOrders();
    }
});

// Console message for admin
console.log('%c🎉 Paradopamine - Site Web', 'color: #9eba72; font-size: 20px; font-weight: bold;');
console.log('%cPour exporter toutes les commandes: Ctrl+Shift+E', 'color: #666; font-size: 12px;');
console.log('%cOu utilisez: exportAllOrders() dans la console', 'color: #666; font-size: 12px;');

// Make exportAllOrders available globally for admin use
window.exportAllOrders = exportAllOrders;
