// كود عداد السلة
let cartCount = 0;
document.addEventListener('DOMContentLoaded', () => {
    const orderButtons = document.querySelectorAll('.order-btn');
    const counterDisplay = document.getElementById('cart-counter');
    
    if (counterDisplay) {
        orderButtons.forEach(button => {
            button.addEventListener('click', () => {
                cartCount++;
                counterDisplay.textContent = cartCount;
                
                // حركة بسيطة للعداد عند الزيادة
                counterDisplay.style.transform = 'scale(1.2)';
                setTimeout(() => counterDisplay.style.transform = 'scale(1)', 200);
            });
        });
    }
});
