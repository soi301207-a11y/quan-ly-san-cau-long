const menu = [
    { name: "RedBull", price: 15000, image: "images/menu/rebbull.jpg" },
    { name: "7up", price: 15000, image: "images/menu/7up.jpg" },
    { name: "Revive", price: 15000, image: "images/menu/revive.jpg" },
    { name: "Pepsi", price: 15000, image: "images/menu/pepsi.jpg" },
    { name: "Sting", price: 18000, image: "images/menu/sting.jpg" },
    { name: "Nước suối", price: 10000, image: "images/menu/nuocsuoi.jpg" }
];

const menuList = document.getElementById("menuList");

// 🛒 giỏ hàng
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderMenu() {
    menuList.innerHTML = "";

    menu.forEach((item, index) => {
        menuList.innerHTML += `
            <div class="card">
                <img src="${item.image}" class="food-image">
                <h2>${item.name}</h2>
                <p>${item.price.toLocaleString()} đ</p>
                <button onclick="addToCart(${index})">Thêm vào giỏ</button>
            </div>
        `;
    });
}

function addToCart(index) {
    const item = menu[index];

    const exist = cart.find(c => c.name === item.name);

    if (exist) {
        exist.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }

    renderCart();
    localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
    let total = 0;

    let cartHTML = "<h2>🛒 Giỏ hàng</h2>";

    cart.forEach((item, i) => {
        total += item.price * item.qty;

        cartHTML += `
            <div class="card">
                <h3>${item.name}</h3>
                <p>${item.price.toLocaleString()} đ</p>
                <p>Số lượng: ${item.qty}</p>

                <button onclick="increase(${i})">+</button>
                <button onclick="decrease(${i})">-</button>
            </div>
        `;
    });

    cartHTML += `<h3>Tổng tiền: ${total.toLocaleString()} đ</h3>`;

    menuList.innerHTML = cartHTML;
    localStorage.setItem("cart", JSON.stringify(cart));
}

function increase(i) {
    cart[i].qty++;
    renderCart();
    localStorage.setItem("cart", JSON.stringify(cart));
}

function decrease(i) {
    cart[i].qty--;

    if (cart[i].qty <= 0) {
        cart.splice(i, 1);
    }

    renderCart();
    localStorage.setItem("cart", JSON.stringify(cart));
}

// init
renderMenu();

function goToPayment() {
    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.href = "payment.html";
}