import React, { createContext, useCallback, useState } from 'react';
import { authService } from '../services/auth.service';
import { storageService } from '../services/storage.service';
import { signOutOfSso } from '../services/sso.service';
import { useInactivityTimeout, clearSessionExpiry } from '../hooks/useInactivityTimeout';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // The signed-in user is kept in localStorage, so a reload stays signed in
  const [user, setUser] = useState(authService.getCurrentUser);

  const login = async () => {
    const loggedInUser = await authService.login();
    clearSessionExpiry();
    setUser(loggedInUser);
    return loggedInUser;
  };

  // Signs out of the app, and of Microsoft too when SSO is on (the browser goes to the Microsoft sign-out page)
  const logout = useCallback(() => {
    signOutOfSso();
    authService.logout();
    clearSessionExpiry();
    setUser(null);
  }, []);

  // 30 minutes without activity: sign out; the Login page then says why
  const handleInactivityTimeout = useCallback(() => {
    storageService.set('signOutReason', 'sessionExpiredInactivity');
    logout();
  }, [logout]);
  useInactivityTimeout(Boolean(user), handleInactivityTimeout);

  const isAdminUser = (target) => target?.role?.toLowerCase() === 'admin';
  const isAdmin = () => isAdminUser(user);

  const hasAppAccess = (moduleId) => isAdmin() || (user?.assignedApps ?? []).includes(moduleId);

  /** Admins land on Admin Portal > Users; other users on the Landing Page of their first module (menu order). */
  const getDefaultRoute = (target = user) => {
    if (!target) return '/login';
    if (isAdminUser(target)) return '/settings/users';
    const ticketModule = MODULES.find((m) => target.assignedApps?.includes(m.id));
    return ticketModule ? `/modules/${ticketModule.id}/tickets` : '/login';
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin, hasAppAccess, getDefaultRoute }}>
      {children}
    </AuthContext.Provider>
  );
};
