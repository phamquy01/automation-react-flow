// API Endpoints
export const API_ENDPOINTS = {
    USERS: '/users',
    POSTS: '/posts',
    COMMENTS: '/comments',
    ALBUMS: '/albums',
    PHOTOS: '/photos',
};

// Application Routes
export const ROUTES = {
    HOME: '/',
    ABOUT: '/about',
    CONTACT: '/contact',
    LOGIN: '/login',
    REGISTER: '/register',
    PROFILE: '/profile',
    DASHBOARD: '/dashboard',
};

// Local Storage Keys
export const STORAGE_KEYS = {
    AUTH_TOKEN: 'authToken',
    USER_DATA: 'userData',
    THEME: 'theme',
    LANGUAGE: 'language',
    SETTINGS: 'appSettings',
};

// Theme Constants
export const THEMES = {
    LIGHT: 'light',
    DARK: 'dark',
    SYSTEM: 'system',
};

// Status Constants
export const STATUS = {
    IDLE: 'idle',
    LOADING: 'loading',
    SUCCESS: 'success',
    ERROR: 'error',
};

// HTTP Status Codes
export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500,
};

// Validation Rules
export const VALIDATION = {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE_REGEX: /^[0-9]{10,11}$/,
    PASSWORD_MIN_LENGTH: 6,
    USERNAME_MIN_LENGTH: 3,
};

// Application Settings
export const APP_CONFIG = {
    APP_NAME: 'MyApp',
    APP_VERSION: '1.0.0',
    API_TIMEOUT: 10000,
    DEBOUNCE_DELAY: 300,
    PAGINATION_LIMIT: 10,
};

// Error Messages
export const ERROR_MESSAGES = {
    NETWORK_ERROR: 'Lỗi kết nối mạng. Vui lòng thử lại.',
    UNAUTHORIZED: 'Bạn không có quyền truy cập.',
    FORBIDDEN: 'Truy cập bị từ chối.',
    NOT_FOUND: 'Không tìm thấy dữ liệu.',
    SERVER_ERROR: 'Lỗi máy chủ. Vui lòng thử lại sau.',
    VALIDATION_FAILED: 'Dữ liệu không hợp lệ.',
    REQUIRED_FIELD: 'Trường này là bắt buộc.',
    INVALID_EMAIL: 'Email không hợp lệ.',
    INVALID_PHONE: 'Số điện thoại không hợp lệ.',
    PASSWORD_TOO_SHORT: `Mật khẩu phải có ít nhất ${VALIDATION.PASSWORD_MIN_LENGTH} ký tự.`,
};

// Success Messages
export const SUCCESS_MESSAGES = {
    SAVE_SUCCESS: 'Lưu thành công!',
    UPDATE_SUCCESS: 'Cập nhật thành công!',
    DELETE_SUCCESS: 'Xóa thành công!',
    SEND_SUCCESS: 'Gửi thành công!',
    LOGIN_SUCCESS: 'Đăng nhập thành công!',
    LOGOUT_SUCCESS: 'Đăng xuất thành công!',
    REGISTER_SUCCESS: 'Đăng ký thành công!',
};