const orders = JSON.parse(localStorage.getItem("orders")) || [];
const orderList = document.getElementById("orderList");

console.log("orders:", orders);

if (!orderList) {
    console.log("KHÔNG TÌM THẤY orderList");
}

function renderOrders() {
    if (!orders || orders.length === 0) {
        orderList.innerHTML = "<p>Chưa có đơn hàng nào</p>";
        return;
    }

    let html = "";

    orders.forEach(o => {
        html += `
            <div class="card">
                <h3>🧾 Đơn #${o.id}</h3>
                <p>⏰ ${o.time}</p>
                <p>💰 ${o.total.toLocaleString()} đ</p>
            </div>
        `;
    });

    orderList.innerHTML = html;
}

renderOrders();