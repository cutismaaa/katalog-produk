import axios, { AxiosError, AxiosInstance } from 'axios';

const api: AxiosInstance = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const method = config.method?.toUpperCase() || 'UNKNOWN';
    const fullUrl = `${config.baseURL || ''}${config.url || ''}`;
    console.log(`[Axios Request] ${method} ${fullUrl}`);
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    console.log(
      '[Axios Error]',
      error.response?.status || error.code || error.message
    );
    return Promise.reject(error);
  }
);

export default api;