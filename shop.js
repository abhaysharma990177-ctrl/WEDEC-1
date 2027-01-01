let items = 0;
const cart = document.getElementById('cart');

document.querySelectorAll('.card button').forEach(function (button) {
    button.addEventListener('click', function () {
        items += 1;
        cart.textContent = 'Cart: ' + items;
    });
});
