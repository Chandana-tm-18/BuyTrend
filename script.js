document.addEventListener('DOMContentLoaded', () => {
    const sizeButtons = document.querySelectorAll('.sizes button');
    sizeButtons.forEach(button => {
        button.addEventListener('click', () => {
            sizeButtons.forEach(btn => btn.classList.remove('selected-size'));
            button.classList.add('selected-size');
        });
    });

    const addToCartBtn = document.querySelector('.btn-add');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            alert('✅ Item added to cart');
        });
    }

    const wishlistBtn = document.querySelector('.btn-wishlist');
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', () => {
            alert('❤️ Added to Wishlist');
        });
    }
});
