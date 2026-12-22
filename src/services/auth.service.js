// import { apiClient } from './network.service';
import { storageService } from './storage.service';
// import { ApiConfig } from '../config/configAPI';

// TODO: temporary until verify-access is enabled; every login is this user
const HARDCODED_USER = { userName: 'Julio Rossie', role: 'user' };

export const authService = {
  /**
   * Loads the signed-in user's profile (the user in the Microsoft access token) and keeps it;
   * throws the API's message (or the error itself when there is none) on failure.
   */
  async login() {
    // try {
    //   // A 401 here is a denied login shown on the Login page, not an expired session
    //   const response = await apiClient.post(ApiConfig.VERIFY_ACCESS, null, { skipUnauthorizedRedirect: true });
    //   const user = response.data.data;
    //   storageService.set('user', user);
    //   return user;
    // } catch (error) {
    //   throw error.response?.data?.message || error;
    // }
    storageService.set('user', HARDCODED_USER);
    return HARDCODED_USER;
  },

  logout() {
    storageService.remove('token');
    storageService.remove('user');
  },

  getCurrentUser() {
    return storageService.get('user');
  }
};
