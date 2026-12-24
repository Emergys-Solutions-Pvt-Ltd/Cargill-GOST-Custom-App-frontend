import { apiClient } from './network.service';
import { storageService } from './storage.service';
import { ApiConfig } from '../config/configAPI';
import { isSsoEnabled } from './msalConfig';

// Signed-in user for local runs without SSO (same shape as the verify-access profile)
const LOCAL_USER = { userName: 'Local User', roleName: 'user' };

export const authService = {
  /**
   * Loads the signed-in user's profile and keeps it: with SSO, the user in the Microsoft access token
   * (verify-access); locally, LOCAL_USER. Throws the API's message (or the error itself when there is none) on failure.
   */
  async login() {
    if (!isSsoEnabled) {
      storageService.set('user', LOCAL_USER);
      return LOCAL_USER;
    }
    try {
      // A 401 here is a denied login shown on the Login page, not an expired session
      const response = await apiClient.post(ApiConfig.VERIFY_ACCESS, null, { skipUnauthorizedRedirect: true });
      const user = response.data.data;
      storageService.set('user', user);
      return user;
    } catch (error) {
      throw error.response?.data?.message || error;
    }
  },

  logout() {
    storageService.remove('token');
    storageService.remove('user');
  },

  getCurrentUser() {
    return storageService.get('user');
  }
};
