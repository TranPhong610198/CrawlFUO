chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "downloadImages") {
        startDownloading(request.data);
    }
});

async function startDownloading(data) {
    const { startID, endID, folderName } = data;

    console.log(`Bắt đầu tải từ ${startID} đến ${endID} vào thư mục ${folderName}...`);

    for (let i = startID; i <= endID; i++) {
        // Build url directly using a generic filename as XenForo only cares about the attachment ID
        const url = `https://fuoverflow.com/attachments/image-webp.${i}/`;

        // Tạo tên file. Nếu có folderName thì lưu vào trong folder đó (nằm trong Downloads)
        let filename = `id_${i}.webp`;
        if (folderName) {
            // Loại bỏ các ký tự đặc biệt không hợp lệ cho tên thư mục
            const safeFolderName = folderName.replace(/[<>:"/\\|?*]+/g, '_').trim();
            if (safeFolderName) {
                filename = `${safeFolderName}/${filename}`;
            }
        }

        chrome.downloads.download({
            url: url,
            filename: filename,
            conflictAction: "overwrite"
        });

        // Nghỉ 500ms giữa mỗi lần tải để tránh quá tải server/trình duyệt
        await new Promise(r => setTimeout(r, 500));
        console.log(`Đã gửi lệnh tải ảnh ID: ${i}`);
    }

    console.log("Hoàn tất gửi toàn bộ lệnh tải!");
}
