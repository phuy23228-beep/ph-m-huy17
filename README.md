# 🎵 Huy Music — Trình Nghe Nhạc Cá Nhân Cao Cấp (Local-First PWA)

**Huy Music** là ứng dụng web nghe nhạc cá nhân kết hợp phong cách thiết kế **Apple Music**, **Spotify** và **iOS 18 Glassmorphism**. Ứng dụng hoạt động theo kiến trúc **Local-First**: toàn bộ tệp nhạc, ảnh bìa, playlist và lịch sử nghe được lưu trữ vĩnh viễn ngay trên thiết bị thông qua **IndexedDB**, bảo vệ tuyệt đối quyền riêng tư và hỗ trợ nghe nhạc **ngoại tuyến (Offline)** hoàn toàn.

---

## ✨ Tính năng nổi bật

- **Giao diện Glassmorphism & Adaptive Ambient:** Nền tự động đổi màu theo tông màu chủ đạo của ảnh bìa bài hát; hỗ trợ chế độ Sáng (Light) và Tối (Dark).
- **Dynamic Island tương tác:** Hiển thị bài hát đang phát, sóng âm động thời gian thực và mở rộng điều khiển nhanh ngay trên giao diện web.
- **Lưu trữ vĩnh viễn với IndexedDB:** Tách biệt bảng lưu trữ tệp âm thanh (`audioBlobs`) và thông tin bài hát (`songs`) giúp tối ưu RAM, không tải toàn bộ thư viện vào bộ nhớ cùng lúc. Hỗ trợ yêu cầu quyền lưu trữ bền vững (`navigator.storage.persist()`), sao lưu và khôi phục dữ liệu.
- **Nghe nhạc nền & Media Session API:** Tiếp tục phát nhạc khi tắt màn hình hoặc chuyển ứng dụng; hiển thị ảnh bìa, tên bài hát và nút điều khiển trên màn hình khóa iPhone/Android cũng như tai nghe Bluetooth.
- **Bộ chỉnh âm Equalizer 5 băng tần (Web Audio API):** Tích hợp các chế độ *Flat, Bass Boost, Pop, Rock, Jazz, Classical, Acoustic* và tùy chỉnh thủ công.
- **Lời bài hát đồng bộ (.LRC / .TXT):** Tự động cuộn theo thời gian phát và cho phép chạm vào từng câu hát để tua nhanh.
- **Quản lý thư viện & Playlist thông minh:** Tải lên nhiều tệp cùng lúc (MP3, WAV, M4A, AAC, FLAC, OGG), kéo thả sắp xếp thứ tự, phát hiện trùng lặp, chỉnh sửa thông tin và ảnh bìa.
- **Cài đặt như ứng dụng gốc (PWA):** Hỗ trợ Service Worker & Cache API để mở và nghe nhạc ngay cả khi không có Internet.

---

## 📁 Cấu trúc thư mục

```text
huy-music/
├── index.html      # Giao diện, logic trình phát, IndexedDB, Web Audio EQ, LRC parser
├── manifest.json   # Cấu hình Progressive Web App (PWA) cho iOS, Android, Desktop
├── sw.js           # Service Worker quản lý bộ nhớ đệm ngoại tuyến (Cache API)
├── icon.svg        # Biểu tượng ứng dụng vector sắc nét
└── README.md       # Tài liệu hướng dẫn cài đặt và triển khai
```

---

## 🚀 Hướng dẫn đưa lên GitHub & Triển khai (GitHub Pages)

### Cách 1: Tải trực tiếp trên trình duyệt (Nhanh nhất)
1. Truy cập [GitHub](https://github.com) và tạo một **Repository** mới (ví dụ: `huy-music`, chọn chế độ **Public**).
2. Nhấn **Add file** → **Upload files**, kéo thả toàn bộ 5 tệp (`index.html`, `manifest.json`, `sw.js`, `icon.svg`, `README.md`) vào và nhấn **Commit changes**.
3. Vào tab **Settings** → chọn mục **Pages** ở thanh menu bên trái.
4. Tại mục **Build and deployment** → **Branch**, chọn nhánh `main` (thư mục `/ (root)`) và nhấn **Save**.
5. Đợi khoảng 1–2 phút, GitHub sẽ cung cấp đường dẫn trang web (dạng `https://<ten-tai-khoan>.github.io/huy-music/`).

### Cách 2: Sử dụng Git Command Line
```bash
git init
git add .
git commit -m "Initial commit: Huy Music PWA"
git branch -M main
git remote add origin https://github.com/<ten-tai-khoan>/huy-music.git
git push -u origin main
```

---

## 📱 Hướng dẫn cài đặt lên màn hình chính (PWA)
- **Trên iPhone (Safari):** Mở trang web → nhấn biểu tượng **Chia sẻ (Share)** → chọn **Thêm vào MH chính (Add to Home Screen)**.
- **Trên Android (Chrome):** Mở trang web → nhấn biểu tượng **3 chấm** → chọn **Cài đặt ứng dụng (Install app)**.
- **Trên Máy tính (Chrome / Edge):** Nhấn biểu tượng **Cài đặt** ở góc phải thanh địa chỉ.
