import {
    useState,
    useEffect
} from 'react';

/**
 * Custom hook để lưu trữ dữ liệu vào localStorage
 * @param {string} key - Key để lưu trong localStorage
 * @param {any} initialValue - Giá trị khởi tạo
 * @returns {array} [value, setValue]
 */
export const useLocalStorage = (key, initialValue) => {
    // Lấy giá trị từ localStorage hoặc sử dụng initialValue
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(`Error reading localStorage key "${key}":`, error);
            return initialValue;
        }
    });

    // Hàm để set giá trị mới
    const setValue = (value) => {
        try {
            // Cho phép value là function để update dựa trên previous value
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);

            // Lưu vào localStorage
            if (valueToStore === undefined) {
                window.localStorage.removeItem(key);
            } else {
                window.localStorage.setItem(key, JSON.stringify(valueToStore));
            }
        } catch (error) {
            console.error(`Error setting localStorage key "${key}":`, error);
        }
    };

    return [storedValue, setValue];
};