import { AdminCredentials, AuthState } from '../types/Auth';

// Admin credentials storage key
const ADMIN_CREDENTIALS_KEY = 'admin_credentials';
const AUTH_STORAGE_KEY = 'admin_auth_session';

// Default admin credentials
const DEFAULT_ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'mahapala2025'
};

// Get current admin credentials (with fallback to defaults)
export const getAdminCredentials = (): AdminCredentials => {
  const stored = localStorage.getItem(ADMIN_CREDENTIALS_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return DEFAULT_ADMIN_CREDENTIALS;
    }
  }
  return DEFAULT_ADMIN_CREDENTIALS;
};

// Update admin credentials
export const updateAdminCredentials = (credentials: AdminCredentials): void => {
  localStorage.setItem(ADMIN_CREDENTIALS_KEY, JSON.stringify(credentials));
};

export const authenticateAdmin = (credentials: AdminCredentials): boolean => {
  const adminCredentials = getAdminCredentials();
  const isValid = credentials.username === adminCredentials.username && 
                  credentials.password === adminCredentials.password;
  
  if (isValid) {
    const authState: AuthState = {
      isAuthenticated: true,
      username: credentials.username
    };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authState));
  }
  
  return isValid;
};

export const getAuthState = (): AuthState => {
  const stored = localStorage.getItem(AUTH_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return { isAuthenticated: false, username: null };
    }
  }
  return { isAuthenticated: false, username: null };
};

export const logout = (): void => {
  localStorage.removeItem(AUTH_STORAGE_KEY);
};

export const isAuthenticated = (): boolean => {
  const authState = getAuthState();
  return authState.isAuthenticated;
};