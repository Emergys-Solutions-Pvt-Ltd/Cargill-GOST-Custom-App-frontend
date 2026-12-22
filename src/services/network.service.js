import axios from 'axios';
import { storageService } from './storage.service';
import {getEnvVar} from "@/utils/checkEnv.utils"
import { isMsalConfigured } from './msalConfig';
import { getAccessToken, clearSsoSession } from './sso.service';

export const apiClient = axios.create({
  baseURL: getEnvVar('VITE_API_BASE_URL_DEV'),
  timeout: 5000,
});

// Send the signed-in user's token with every call (with SSO, the Microsoft access token)
apiClient.interceptors.request.use(async (config) => {
  if (isMsalConfigured) {
    const accessToken = await getAccessToken();
    if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
  }

  const token = storageService.get('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Expired or invalid token: sign out (of Microsoft too, in this browser) and go to the login page, which shows why.
// A call made with { skipUnauthorizedRedirect: true } (verify-access) handles its own 401 instead.
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 && !error.config?.skipUnauthorizedRedirect) {
      storageService.remove('token');
      storageService.remove('user');
      storageService.set('signOutReason', 'sessionNoLongerValid');
      await clearSsoSession();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
