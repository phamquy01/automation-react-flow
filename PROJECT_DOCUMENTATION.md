# MyApp - React Project Documentation

## 📋 Tổng quan dự án

**MyApp** là một ứng dụng React hiện đại được xây dựng với những công nghệ tốt nhất hiện tại. Dự án được thiết lập với cấu trúc chuyên nghiệp, dễ bảo trì và mở rộng.

## 🚀 Công nghệ sử dụng

### Frontend Framework

- **React 19.1.1** - Thư viện UI hiện đại
- **Vite 7.1.7** - Build tool nhanh và hiệu quả
- **React Router DOM 6.26.1** - Routing cho SPA

### Styling & UI

- **TailwindCSS 3.4.13** - Utility-first CSS framework
- **PostCSS 8.4.47** - CSS post-processor
- **Autoprefixer 10.4.20** - Auto thêm vendor prefixes

### Development Tools

- **ESLint 9.36.0** - Linting tool
- **Prettier 3.3.3** - Code formatting
- **Styled Components 6.1.13** - CSS-in-JS (optional)

### HTTP Client & Utilities

- **Axios 1.7.7** - HTTP client
- **Custom Hooks** - Hooks tái sử dụng
- **Context API** - State management

---

## 📁 Cấu trúc thư mục

```
automation/
├── public/                 # Static files
│   └── vite.svg           # Vite logo
├── src/                   # Source code
│   ├── assets/            # Images, icons, fonts
│   │   └── react.svg
│   ├── components/        # Reusable components
│   │   ├── Header.jsx     # Navigation header
│   │   └── Footer.jsx     # Footer component
│   ├── pages/             # Page components
│   │   ├── Home.jsx       # Homepage
│   │   ├── About.jsx      # About page
│   │   └── Contact.jsx    # Contact page
│   ├── hooks/             # Custom React hooks
│   │   ├── useFetch.js    # API fetching hook
│   │   └── useLocalStorage.js # LocalStorage hook
│   ├── services/          # API services
│   │   └── api.js         # Axios configuration & API calls
│   ├── context/           # React Context
│   │   └── AppContext.jsx # Global app state
│   ├── utils/             # Utility functions & constants
│   │   ├── helpers.js     # Helper functions
│   │   └── constants.js   # App constants
│   ├── styles/            # Additional styles (if needed)
│   ├── App.jsx            # Main App component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles + Tailwind imports
├── .env                   # Environment variables (dev)
├── .env.production        # Environment variables (prod)
├── .gitignore            # Git ignore rules
├── .prettierrc           # Prettier configuration
├── eslint.config.js      # ESLint configuration
├── postcss.config.js     # PostCSS configuration
├── tailwind.config.js    # Tailwind configuration
├── vite.config.js        # Vite configuration
├── package.json          # Dependencies & scripts
└── README.md             # Project documentation
```

---

## 🛠️ Hướng dẫn sử dụng

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Chạy development server

```bash
npm run dev
```

- Server sẽ chạy tại: `http://localhost:5173`
- Hot Module Replacement (HMR) được bật sẵn

### 3. Build production

```bash
npm run build
```

- Files được build vào thư mục `dist/`

### 4. Preview production build

```bash
npm run preview
```

### 5. Lint code

```bash
npm run lint
```

### 6. Format code

```bash
npm run format
```

---

## 📂 Chi tiết các thành phần

### 🧩 Components

#### Header.jsx

- Navigation chính của ứng dụng
- Responsive menu cho mobile
- Integration với React Router

#### Footer.jsx

- Footer với thông tin công ty
- Social links
- Quick navigation

### 📄 Pages

#### Home.jsx

- Landing page với hero section
- Feature showcase
- Interactive counter demo

#### About.jsx

- Thông tin về dự án
- Tech stack showcase
- Project statistics

#### Contact.jsx

- Contact form với validation
- Company information
- Working hours

### 🪝 Custom Hooks

#### useFetch.js

```jsx
const { data, loading, error, refetch } = useFetch(apiFunction);
```

- Quản lý API calls
- Loading và error states
- Refetch functionality

#### useLocalStorage.js

```jsx
const [value, setValue] = useLocalStorage('key', initialValue);
```

- Sync state với localStorage
- Automatic JSON parsing/stringifying

### 🌐 Services

#### api.js

- Axios instance với interceptors
- Request/response logging
- Error handling
- Auth token management

### 🔧 Utils

#### helpers.js

- `formatDate()` - Format dates
- `formatCurrency()` - Format Vietnamese currency
- `debounce()` - Debounce function calls
- `isValidEmail()` - Email validation
- Và nhiều utilities khác...

#### constants.js

- API endpoints
- Route definitions
- Error messages
- Validation rules

### 🌍 Context

#### AppContext.jsx

- Global state management
- Theme switching
- User authentication
- Notification system

---

## ⚙️ Cấu hình

### Environment Variables

#### Development (.env)

```bash
VITE_APP_NAME=MyApp
VITE_API_BASE_URL=https://jsonplaceholder.typicode.com
VITE_ENABLE_DEBUG=true
```

#### Production (.env.production)

```bash
VITE_APP_NAME=MyApp
VITE_API_BASE_URL=https://your-api.com
VITE_ENABLE_DEBUG=false
```

### TailwindCSS

- Custom color palette
- Component classes
- Responsive breakpoints
- Inter font integration

### Prettier

- Semi-colons: true
- Single quotes: true
- Tab width: 2 spaces
- Trailing commas: ES5

---

## 🎨 Styling Guide

### TailwindCSS Classes

```css
/* Buttons */
.btn-primary - Primary button style
.btn-secondary - Secondary button style

/* Layout */
.container - Max-width container with padding
.card - Card component with shadow and border

/* Responsive */
sm: - Small screens (640px+)
md: - Medium screens (768px+)
lg: - Large screens (1024px+)
xl: - Extra large screens (1280px+)
```

### Color Palette

```css
Primary: Blue (#3b82f6)
- primary-50 to primary-700

Gray: Neutral grays
- gray-50 to gray-900
```

---

## 🚀 Phát triển dự án

### Thêm Page mới

1. Tạo component trong `src/pages/`
2. Import và thêm route vào `App.jsx`
3. Thêm navigation link vào `Header.jsx`

### Thêm Component mới

1. Tạo file trong `src/components/`
2. Follow naming convention: PascalCase
3. Export default component

### Thêm API Service

1. Thêm functions vào `src/services/api.js`
2. Use existing apiService methods
3. Handle errors appropriately

### State Management

1. Use Context API cho global state
2. Use useState cho local component state
3. Use custom hooks cho logic tái sử dụng

---

## 📝 Best Practices

### Code Organization

- Một component một file
- Descriptive naming
- Consistent file structure

### React

- Use functional components
- Custom hooks cho logic tái sử dụng
- Proper dependency arrays trong useEffect

### Styling

- Mobile-first approach
- Use semantic class names
- Consistent spacing với Tailwind

### Performance

- Lazy loading cho routes
- Memoization khi cần thiết
- Optimize images và assets

---

## 🛠️ Troubleshooting

### Common Issues

#### Port 5173 đã được sử dụng

```bash
npm run dev -- --port 3000
```

#### Module not found errors

```bash
npm install
```

#### Build errors

```bash
npm run lint
npm run format
```

### Development Tips

1. Use React Developer Tools
2. Check browser console for errors
3. Use network tab for API debugging
4. Utilize hot reloading for fast development

---

## 📦 Deployment

### Vercel (Recommended)

```bash
npm run build
# Deploy dist/ folder
```

### Netlify

```bash
npm run build
# Drag & drop dist/ folder
```

### Manual

```bash
npm run build
# Upload dist/ folder to web server
```

---

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch
3. Commit changes
4. Submit pull request

---

## 📄 License

MIT License - xem file LICENSE để biết thêm chi tiết.

---

## 📞 Support

Nếu bạn gặp vấn đề hoặc có câu hỏi:

1. Check documentation này
2. Search trong issues
3. Tạo issue mới nếu cần

**Happy Coding! 🎉**
