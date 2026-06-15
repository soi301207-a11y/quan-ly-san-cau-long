const invoices = JSON.parse(localStorage.getItem("customers")) || [];

const invoiceList = document.getElementById("invoiceList");
const invoiceDetail = document.getElementById("invoiceDetail");

console.log("invoice chạy");

function renderInvoices() {

    if (!invoiceList) {
        console.log("Không có invoiceList");
        return;
    }

    if (invoices.length === 0) {
        invoiceList.innerHTML = "<p>Chưa có hóa đơn</p>";
        return;
    }

    let html = "";

    invoices.forEach(inv => {
        html += `
            <div class="card">
                <h3>🧾 Hóa đơn</h3>
                <p>⏰ ${inv.time}</p>
                <p>💰 ${inv.total.toLocaleString()} đ</p>

                <button onclick="viewInvoice(${inv.id})">
                    Xem chi tiết
                </button>
            </div>
        `;
    });

    invoiceList.innerHTML = html;
}

function viewInvoice(id) {

    const inv = invoices.find(i => i.id === id);

    if (!inv) return;

    let html = `
        <div class="card">
            <h2>Chi tiết hóa đơn</h2>
            <p>⏰ ${inv.time}</p>
            <p>💰 ${inv.total.toLocaleString()} đ</p>
            <hr>
    `;

    inv.items.forEach(i => {
        html += `<p>${i.name} - ${i.qty} x ${i.price}</p>`;
    });

    html += `</div>`;

    invoiceDetail.innerHTML = html;
}

renderInvoices();