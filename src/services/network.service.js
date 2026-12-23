import axios from 'axios';
import { storageService } from './storage.service';
import {getEnvVar} from "@/utils/checkEnv.utils"

export const apiClient = axios.create({
  baseURL: getEnvVar('VITE_API_BASE_URL_DEV'),
  timeout: 5000,
});

// Send the signed-in user's token with every call
apiClient.interceptors.request.use((config) => {
  const token = storageService.get('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Logs every failed call; an expired or invalid token also signs out and goes to the login page
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // The request body is left out because it can hold personal data
    console.error('API call failed', {
      url: error.config?.url,
      status: error.response?.status,
      message: error.response?.data?.message ?? error.message,
      errors: error.response?.data?.errors,
    });
    if (error.response?.status === 401) {
      storageService.remove('token');
      storageService.remove('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
