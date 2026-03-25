# ✦ Nguyễn Đinh Tiến Dũng | Frontend Developer Portfolio

[![Vercel Deployment](https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge&logo=vercel)](https://25-3-2026.vercel.app/)

Một trang Portfolio cá nhân hiện đại, sạch sẽ và phản hồi tốt (responsive) được xây dựng bằng **React** và **Vite 4**. Dự án này trưng bày các kỹ năng chuyên môn, các dự án tiêu biểu và thông tin liên hệ với phong cách thiết kế cao cấp (vàng đồng / tối).

## 🚀 Demo Trực Tiếp

Xem trang web tại: **[https://25-3-2026.vercel.app/](https://25-3-2026.vercel.app/)**

![Giao diện Portfolio](./public/img/screenshot.png)

## ✨ Tính năng nổi bật

- 📱 **Phản hồi hoàn toàn (Responsive):** Tối ưu hóa cho mọi kích thước màn hình từ điện thoại đến máy tính để bàn.
- 🎨 **Thiết kế cao cấp:** Bố cục sạch sẽ với các điểm nhấn màu vàng đồng (`#b48c48`) sang trọng.
- 🖱️ **Điều hướng mượt mà:** Trải nghiệm cuộn trang mượt mà giữa các mục.
- 📍 **Scroll Spy:** Các liên kết menu tự động cập nhật trạng thái hoạt động khi cuộn trang.
- ⚡ **Hiệu năng Vite 4:** Tốc độ phát triển và build cực nhanh.

## 🛠️ Công nghệ sử dụng

- **Cốt lõi:** [React 18](https://reactjs.org/)
- **Công cụ Build:** [Vite 4](https://vitejs.dev/)
- **Định dạng:** Vanilla CSS (Sử dụng Flexbox/Grid hiện đại)
- **Font chữ:** [Inter](https://fonts.google.com/specimen/Inter) qua Google Fonts
- **Icon:** [Font Awesome 6](https://fontawesome.com/)

## 📁 Cấu trúc dự án

```text
├── public/
│   ├── img/            # Hình ảnh cục bộ (avatar, ảnh chụp màn hình)
│   └── favicon.ico
├── src/
│   ├── assets/         # Tài nguyên tĩnh được quản lý bởi Vite
│   ├── components/     # (Dự kiến) Các UI Components tái sử dụng
│   ├── App.jsx         # Logic và bố cục chính của ứng dụng
│   ├── index.css       # Styles toàn cục và các biến theme
│   └── main.jsx        # Điểm đầu vào (entry point) của App
├── index.html          # Template HTML
├── package.json        # Dependencies và script
└── vite.config.js      # Cấu hình Vite
```

## 🚀 Hướng dẫn khởi chạy

### Yêu cầu hệ thống

- [Node.js](https://nodejs.org/) (Khuyến nghị phiên bản 16.x trở lên)
- [npm](https://www.npmjs.com/) hoặc [yarn](https://yarnpkg.com/)

### Cài đặt

1. Clone repository:
   ```bash
   git clone <repository-url>
   cd <project-folder>
   ```

2. Cài đặt các gói phụ thuộc:
   ```bash
   npm install
   ```

3. Chạy server phát triển:
   ```bash
   npm run dev
   ```

4. Truy cập trình duyệt tại địa chỉ: `http://localhost:5173/`.

### Biên dịch ứng dụng (Build)

Để tạo bản phân phối chính thức trong thư mục `dist/`:
```bash
npm run build
```

Để xem thử bản build chính thức trên máy cục bộ:
```bash
npm run preview
```

## 👨‍💻 Tác giả

**Nguyễn Đinh Tiến Dũng**
- Địa điểm: Quảng Ninh, Việt Nam
- Github: [@dungkon02](https://github.com/dungkon02)
- Email: [dungnguyen200214@gmail.com](mailto:dungnguyen200214@gmail.com)

---
*Được phát triển với niềm đam mê và sự tỉ mỉ.*
