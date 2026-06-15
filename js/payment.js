const cart = JSON.parse(localStorage.getItem("cart")) || [];
const bill = document.getElementById("bill");

function renderBill() {
    if (cart.length === 0) {
        bill.innerHTML = "<p>🛒 Không có đơn hàng</p>";
        return;
    }

    let total = 0;
    let html = "<div class='cards'>";

    cart.forEach(item => {
        total += item.price * item.qty;

        html += `
            <div class="card">
                <h3>${item.name}</h3>
                <p>${item.price.toLocaleString()} đ</p>
                <p>Số lượng: ${item.qty}</p>
            </div>
        `;
    });

    html += "</div>";

    html += `
        <h2>💰 Tổng tiền: ${total.toLocaleString()} đ</h2>
        <button onclick="payNow()" class="pay-btn">
            💳 Xác nhận thanh toán
        </button>
    `;

    bill.innerHTML = html;
}

function payNow() {
    let revenue = JSON.parse(localStorage.getItem("revenue")) || 0;
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
    });

    // 💰 cập nhật doanh thu
    revenue += total;
    localStorage.setItem("revenue", JSON.stringify(revenue));

    // 🧾 lưu hóa đơn
    const newOrder = {
        id: Date.now(),
        items: cart,
        total: total,
        time: new Date().toLocaleString()
    };

    orders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));

    alert("Thanh toán thành công 🎉");

    localStorage.removeItem("cart");

    window.location.href = "index.html";
    const invoice = {
    id: Date.now(),
    time: new Date().toLocaleString(),
    items: cart,
    total: total
};

let invoices = JSON.parse(localStorage.getItem("customers")) || [];

invoices.push(invoice);

localStorage.setItem("customers", JSON.stringify(invoices));
}
function payNow() {
    let revenue = JSON.parse(localStorage.getItem("revenue")) || 0;
    let customers = JSON.parse(localStorage.getItem("customers")) || [];

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
    });

    revenue += total;
    localStorage.setItem("revenue", JSON.stringify(revenue));

    // 👤 tạo khách hàng
    const customer = {
        id: Date.now(),
        name: "Khách lẻ",
        items: cart,
        total: total,
        time: new Date().toLocaleString()
    };

    customers.push(customer);
    localStorage.setItem("customers", JSON.stringify(customers));

    alert("Thanh toán thành công 🎉");

    localStorage.removeItem("cart");

    window.location.href = "index.html";
}
console.log("PAY NOW RUN");
renderBill();