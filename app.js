// 🔥 Dữ liệu sản phẩm SIÊU ĐẸP
const products = [
    {
        id: 1,
        name: "Nike Air Force 1 ",
        price: "2.590.000đ",
        image: "https://img01.ztat.net/article/spp-media-p1/54ebff14c74f4e55a760de6f09436896/99693223863b4d87871e6aada1547495.jpg?imwidth=1800&filter=packshot",
        badge: "🔥 Hot"
    },
    {
        id: 2,
        name: "Adidas Ultraboost 22",
        price: "3.490.000đ",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        badge: "✨ New"
    },
    {
        id: 3,
        name: "Converse Chuck 70",
        price: "1.890.000đ",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCtFxI5Q28blibEmEHr6n0HVDXPJUEWKARmg&s",
        badge: "💰 -25%"
    },
    {
        id: 4,
        name: "Vans Old Skool",
        price: "2.190.000đ",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxkbQXJPHaM5hgpLjLvWYvpw_ZGXOT9S_X3w&s",
        badge: "⭐ Sale"
    },
    {
        id: 5,
        name: "Puma RS-X³",
        price: "2.990.000đ",
        image: "https://cdn-images.farfetch-contents.com/18/06/94/78/18069478_38511887_1000.jpg",
        badge: "🔥 Hot"
    },
    {
        id: 6,
        name: "Jordan 1 Low",
        price: "4.290.000đ",
        image: "https://ash.vn/cdn/shop/files/AURORA_HV4089-201_PHSRH001-2000_1800x.jpg?v=1764438944",
        badge: "💎 Premium"
    },
    {
        id: 7,
        name: "Birkenstock Arizona",
        price: "1.490.000đ",
        image: "https://plazashoestore.com/cdn/shop/files/2026-Arizona-Soft-Tabacco-Tob_552811_552813_6617.jpg?v=1774881563&width=1200",
        badge: "💰 -35%"
    },
    {
        id: 8,
        name: "Crocs Classic Clog",
        price: "1.190.000đ",
        image: "https://www.crocs.com.vn/cdn/shop/files/10001-214-2_1080x.jpg?v=1768280673",
        badge: "✨ New"
    }
];

// 🎬 Khởi tạo ứng dụng SIÊU NHANH
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Website loaded! Rendering products...');
    
    initSlider();
    renderProducts();  // ← QUAN TRỌNG: Render sản phẩm ngay!
    initMobileMenu();
    initSmoothScroll();
    updateCartCount();
    
    console.log('✅ All features initialized!');
});

// 🎨 Slider Banner 3D
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    slideInterval = setInterval(nextSlide, 4000);
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            currentSlide = index;
            showSlide(currentSlide);
            slideInterval = setInterval(nextSlide, 4000);
        });
    });
}

// 🛒 Render sản phẩm SIÊU ĐẸP
function renderProducts() {
    console.log('🎨 Rendering', products.length, 'products...');
    
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) {
        console.error('❌ productsGrid not found!');
        return;
    }
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-badge">${product.badge}</span>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">${product.price}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i>
                    Thêm vào giỏ
                </button>
            </div>
        </div>
    `).join('');
    
    console.log('✅ Products rendered successfully!');
    
    // Thêm hiệu ứng stagger animation cho từng card
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// 🛍️ Giỏ hàng FULL FEATURE
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(productId) {
    console.log('🛒 Adding product', productId, 'to cart...');
    
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showCartPopup();
    
    // Hiệu ứng nút click
    const button = event.target.closest('.add-to-cart');
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
    const cartCount = document.getElementById('cartCount');
    const mobileCartCount = document.getElementById('mobileCartCount');
    
    if (cartCount) cartCount.textContent = totalItems;
    if (mobileCartCount) mobileCartCount.textContent = totalItems;
    
    console.log('📊 Cart updated:', totalItems, 'items');
}

// 🎉 Popup thông báo SIÊU ĐẸP
function showCartPopup() {
    const popup = document.getElementById('cartPopup');
    if (!popup) return;
    
    popup.classList.add('show');
    
    // Âm thanh (optional)
    // new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEA...').play();
    
    setTimeout(() => {
        popup.classList.remove('show');
    }, 3500);
}

// 📱 Mobile Menu
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (!hamburger || !mobileMenu) return;
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });
    
    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });
}

// 🌀 Smooth scroll
function initSmoothScroll() {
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
}

// 🌟 Intersection Observer cho animation scroll
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.product-card, .about-content, .features').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.8s ease';
        observer.observe(el);
    });
}

// Khởi tạo animation khi load xong
window.addEventListener('load', initScrollAnimations);