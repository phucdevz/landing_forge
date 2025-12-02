# Landing Forge

## 🚀 Quick Start

### Important: Use a Local Web Server

This project uses JavaScript `fetch()` to load header and footer components. **You MUST use a local web server** - opening HTML files directly (file://) will not work due to browser CORS security restrictions.

### Running the Project

**Option 1: Python (Recommended)**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then open: `http://localhost:8000`

**Option 2: Node.js**
```bash
npx http-server
```
Then open: `http://localhost:8080`

**Option 3: VS Code Live Server**
1. Install "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

**Option 4: PHP**
```bash
php -S localhost:8000
```

---

# Landing Forge - Website Bán Landing Page Templates

## Cấu trúc Website

Website đã được tổ chức lại với cấu trúc chuyên nghiệp:

```
landing_forge/
├── index.html                    # Trang chủ
├── assets/                       # Thư mục chứa CSS và JS
│   ├── css/
│   │   └── main.css             # CSS chung cho toàn bộ website
│   └── js/
│       └── tailwind-config.js   # Cấu hình Tailwind CSS
└── pages/
    ├── shop/
    │   └── index.html            # Trang cửa hàng / danh sách sản phẩm
    ├── product/
    │   └── index.html            # Trang chi tiết sản phẩm
    ├── cart/
    │   └── index.html            # Trang giỏ hàng
    ├── checkout/
    │   └── index.html            # Trang thanh toán
    ├── auth/
    │   └── index.html            # Trang đăng ký / đăng nhập
    ├── about/
    │   └── index.html            # Trang về chúng tôi
    └── services/
        └── index.html            # Trang dịch vụ tùy chỉnh
```

## Các Trang Chính

1. **Trang chủ (index.html)**: Hero section, features, sản phẩm nổi bật
2. **Cửa hàng (pages/shop/index.html)**: Danh sách tất cả sản phẩm với bộ lọc
3. **Chi tiết sản phẩm (pages/product/index.html)**: Thông tin chi tiết, hình ảnh, giá
4. **Giỏ hàng (pages/cart/index.html)**: Xem và quản lý sản phẩm trong giỏ
5. **Thanh toán (pages/checkout/index.html)**: Form thanh toán và xác nhận đơn hàng
6. **Đăng ký (pages/auth/index.html)**: Tạo tài khoản mới
7. **Về chúng tôi (pages/about/index.html)**: Giới thiệu công ty, đội ngũ
8. **Dịch vụ (pages/services/index.html)**: Dịch vụ thiết kế landing page theo yêu cầu

## Navigation Links

Tất cả các trang đã được liên kết với nhau:
- Logo: Link về trang chủ
- Menu navigation: Liên kết giữa các trang
- Buttons: Link đến các trang tương ứng (giỏ hàng, thanh toán, v.v.)

## Công nghệ Sử dụng

- **HTML5**: Cấu trúc semantic
- **Tailwind CSS**: Framework CSS utility-first
- **Material Symbols**: Icon library
- **Manrope Font**: Google Fonts

## Tính năng

- ✅ Responsive design (Desktop, Tablet, Mobile)
- ✅ Dark mode support
- ✅ Navigation liên kết đầy đủ
- ✅ Cấu trúc thư mục chuyên nghiệp
- ✅ Tên file và thư mục chuẩn (tiếng Anh)
- ✅ CSS và JavaScript được tách riêng để dễ quản lý
- ✅ Code được format và tổ chức rõ ràng

## Cách Sử dụng

1. Mở `index.html` trong trình duyệt để xem trang chủ
2. Điều hướng giữa các trang thông qua menu hoặc các link
3. Tất cả các trang đã được liên kết với nhau

## Lưu ý

- Các file gốc trong thư mục tiếng Việt vẫn được giữ lại
- Các file mới đã được tạo trong thư mục `pages/` với tên chuyên nghiệp
- Tất cả các link đã được cập nhật để liên kết đúng giữa các trang
