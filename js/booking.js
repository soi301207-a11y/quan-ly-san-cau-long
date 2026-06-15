let courts = JSON.parse(localStorage.getItem("courts")) || [
    { name: "Sân 1" },
    { name: "Sân 2" },
    { name: "Sân 3" }
];

const courtList = document.getElementById("courtList");
const courtSelect = document.getElementById("courtSelect");

function loadSelect() {
    const courtSelect = document.getElementById("courtSelect");

    if (!courtSelect) {
        console.log("Không tìm thấy select");
        return;
    }

    let html = "";

    courts.forEach((c, i) => {
        html += `<option value="${i}">${c.name}</option>`;
    });

    courtSelect.innerHTML = html;
}

function renderCourts() {
    let html = "";

    courts.forEach((c, i) => {
        html += `
            <div class="card">
                <h3>${c.name}</h3>
            </div>
        `;
    });

    courtList.innerHTML = html;
}

function bookByTime() {
    const index = document.getElementById("courtSelect").value;
    const start = Number(document.getElementById("startHour").value);
    const end = Number(document.getElementById("endHour").value);

    if (!start || !end || end <= start) {
        alert("Giờ không hợp lệ");
        return;
    }

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    // 🔥 CHECK TRÙNG GIỜ
   const isConflict = bookings.some(b => {
    return (
        b.court === courts[index].name && // 🔥 thêm điều kiện sân
        (
            (start >= b.start && start < b.end) ||
            (end > b.start && end <= b.end) ||
            (start <= b.start && end >= b.end)
        )
    );
});

    if (isConflict) {
        alert("❌ Sân đã có người đặt trong khung giờ này!");
        return;
    }

    const hours = end - start;
    const pricePerHour = 120000;
    const total = hours * pricePerHour;

    bookings.push({
        court: courts[index].name,
        start,
        end,
        hours,
        total
    });
let revenue = JSON.parse(localStorage.getItem("revenue")) || 0;
revenue += total;
localStorage.setItem("revenue", JSON.stringify(revenue));
    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("✅ Đặt sân thành công! " + total.toLocaleString() + "đ");
}
loadSelect();
renderCourts();