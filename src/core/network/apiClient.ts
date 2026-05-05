import axios from 'axios';
import { ApiEndpoints } from './ApiEndpoints';

const BASE_URL = ApiEndpoints.baseUrl;

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  async (config) => {
    // Add token from storage here if needed
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Handle global errors here
    return Promise.reject(error);
  }
);
