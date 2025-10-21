import {
    useState,
    useEffect
} from 'react';

/**
 * Custom hook để thực hiện API calls với loading và error states
 * @param {function} apiFunction - Function để call API
 * @param {any} dependency - Dependency để trigger lại API call
 * @returns {object} { data, loading, error, refetch }
 */
export const useFetch = (apiFunction, dependency = null) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);
            const result = await apiFunction();
            setData(result);
        } catch (err) {
            setError(err.message || 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [dependency]);

    return {
        data,
        loading,
        error,
        refetch: fetchData
    };
};