function openProductPage(productId) {
    window.location.href = `product.html?product=product${productId}`;
}

const products = [
    { id: 1, name: 'Gopala', price: '$20', size: '0', category: 'Regular', image: 'images/product1.jpg' },
    { id: 2, name: 'Damodara', price: '$15', size: '0', category: 'Regular', image: 'images/product4.jpg' },
    { id: 3, name: 'Achyuta', price: '$38', size: '1', category: 'Premium', image: 'images/product5.jpg' },
   // { id: 4, name: '', price: '₹80', size: '0', category: 'Flowers', image: 'images/product7.jpg' },
    { id: 5, name: 'Madhusudana', price: '$24', size: '0', category: 'Flower Series', image: 'images/product9.jpg' },
    { id: 6, name: 'Shyam', price: '$22', size: '0', category: 'Regular', image: 'images/product11.jpg' },
    { id: 7, name: 'Mukunda', price: '$40', size: '3', category: 'Premium', image: 'images/product13.jpg' },
    { id: 8, name: 'Keshava', price: '$24', size: '0', category: 'Regular', image: 'images/product15.jpg' },
    { id: 9, name: 'Hari', price: '$22', size: '0', category: 'Regular', image: 'images/product18.jpg' },
    { id: 10, name: 'Vasudeva', price: '$18', size: '0', category: 'Regular', image: 'images/product20.jpg' },
    { id: 11, name: 'Madhava', price: '$35', size: '3', category: 'Regular', image: 'images/product22.jpg' },
    { id: 12, name: 'Achyuta', price: '$50', size: '4', category: 'Premium', image: 'images/product25.jpg' },
    { id: 13, name: 'Mukunda', price: '$40', size: '3', category: 'Premium', image: 'images/product28.jpg' },
    { id: 14, name: 'Govinda', price: '$30', size: '1', category: 'Regular', image: 'images/product30.jpg' },
    { id: 15, name: 'Mukunda', price: '$40', size: '3', category: 'Premium', image: 'images/product33.jpg' },
    { id: 16, name: 'Achyuta', price: '$50', size: '3', category: 'Premium', image: 'images/product35.jpg' },
    { id: 17, name: 'Kamalnayana', price: '$40', size: '0', category: 'Premium', image: 'images/product38.jpg' },
    { id: 18, name: 'Manohara', price: '$25', size: '0', category: 'Premium', image: 'images/product41.jpg' },
    { id: 19, name: 'Murari', price: '$20', size: '0', category: 'Regular', image: 'images/product44.jpg' },
    { id: 20, name: 'Giridhara', price: '$28', size: '0', category: 'Regular', image: 'images/product47.jpg' },
    { id: 21, name: 'Kamalnayana', price: '$60', size: '3', category: 'Premium', image: 'images/product49.jpg' },
    { id: 22, name: 'Keshava', price: '$24', size: '0', category: 'Regular', image: 'images/product53.jpg' },
    { id: 23, name: 'Aniruddha', price: '$50', size: '4', category: 'Regular', image: 'images/product56.jpg' },
    { id: 24, name: 'Padmanabha', price: '$55', size: '0', category: 'Flower Series', image: 'images/product59.jpg' },
];
// For rose - Madan-mohan.

function filterProducts(category) {
    const catalog = document.querySelector('.catalog');
    catalog.innerHTML = '';

    const filteredProducts = category === 'All Products' ? products : products.filter(product => product.category === category);

    filteredProducts.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.setAttribute('onclick', `openProductPage(${product.id})`);

        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <p class="product-name">${product.name}</p>
            <div class="product-meta-row">
                <span class="product-price">${product.price}</span>
                <span class="product-size"><strong>Size:</strong> ${product.size}</span>
            </div>
        `;

        catalog.appendChild(productDiv);
    });
}

// Add event listeners to category buttons
const categoryButtons = document.querySelectorAll('.category');
categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        document.querySelector('.category.active').classList.remove('active');
        button.classList.add('active');
        filterProducts(button.textContent);
    });
});

// Initialize with all products
filterProducts('All Products');

const productDetails = {
    1: {
        name: 'abc',
        images: ['images/product1.jpg', 'images/product2.jpg', 'images/product3.jpg'],
        price: '₹180',
        shipping: 'Ships within 7-14 days',
        support: 'Dont call me '
    },
    2: {
        name: 'Sunflower Scooty Charm',
        images: ['images/product4.jpg', 'images/product5.jpg'],
        price: '₹150',
        shipping: 'Ships within 7-14 days',
        support: 'DM me on IG @handcrafted_by_eshaluv for queries'
    },
    // Add more products here
};

function loadProductDetails(productId) {
    const product = productDetails[productId];
    if (!product) return;

    document.querySelector('.product-details h2').textContent = product.name;
    document.querySelector('.product-details .product-price').textContent = product.price;
    document.querySelector('.product-details .shipping').textContent = product.shipping;
    document.querySelector('.product-details .support').textContent = product.support;

    const carousel = document.querySelector('.carousel');
    const carouselImage = document.querySelector('#carousel-image');
    const dotsContainer = document.querySelector('.carousel-dots');

    carouselImage.src = product.images[0];
    dotsContainer.innerHTML = '';

    product.images.forEach((image, index) => {
        const dot = document.createElement('button');
        dot.className = index === 0 ? 'active' : '';
        dot.addEventListener('click', () => {
            carouselImage.src = image;
            updateDots(index);
        });
        dotsContainer.appendChild(dot);
    });

    function updateDots(activeIndex) {
        const dots = dotsContainer.querySelectorAll('button');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === activeIndex);
        });
    }
}

// Example: Load product details for product ID 1
loadProductDetails(1);
