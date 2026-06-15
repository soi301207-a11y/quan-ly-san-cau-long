let courts = JSON.parse(localStorage.getItem("courts")) || [];

function saveCourts() {
    localStorage.setItem("courts", JSON.stringify(courts));
}
function addCourt() {
    const name = document.getElementById("courtName").value.trim();
    const price = Number(document.getElementById("courtPrice").value);

    if (!name || isNaN(price) || price <= 0) {
        alert("Nhập đúng tên và giá hợp lệ!");
        return;
    }

    courts.push({
        id: Date.now(),
        name,
        price,
        status: "empty"
    });

    saveCourts();
    renderCourts();
}
function deleteCourt(id) {
    courts = courts.filter(c => c.id !== id);

    saveCourts();
    renderCourts();
}
function renderCourts() {
    const courtList = document.getElementById("courtList");
    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    courtList.innerHTML = "";

    courts.forEach(c => {

        const isBooked = bookings.some(b => b.courtId === c.id);
        const statusText = isBooked ? "🔴 Đang đặt" : "🟢 Trống";

        const price = Number(c.price) || 0;

        courtList.innerHTML += `
            <div class="card">
                <h2>🏸 ${c.name}</h2>
                <p>${statusText}</p>
                <p>💰 ${price.toLocaleString()} đ / giờ</p>

                <button onclick="deleteCourt(${c.id})">🗑 Xóa</button>
            </div>
        `;
    });
}
function init() {
    renderCourts();
}

init();
