document.getElementById('downloadBtn').addEventListener('click', () => {
    const startID = parseInt(document.getElementById('startID').value, 10);
    const endID = parseInt(document.getElementById('endID').value, 10);
    const folderName = document.getElementById('folderName').value.trim();

    if (isNaN(startID) || isNaN(endID) || startID > endID) {
        alert("ID bắt đầu và kết thúc không hợp lệ!");
        return;
    }

    // Đổi text nút thành Trạng thái đang tải
    const btn = document.getElementById('downloadBtn');
    btn.innerText = "Đã gửi lệnh tải chạy ngầm...";
    btn.disabled = true;

    // Gửi Message tới background.js để tải ảnh liên tục không lo popup bị đóng
    chrome.runtime.sendMessage({
        action: "downloadImages",
        data: { startID, endID, folderName }
    });

    // Tuỳ chọn: Tự động đóng popup sau 2 giây để người dùng làm việc khác
    setTimeout(() => {
        window.close();
    }, 2000);
});
