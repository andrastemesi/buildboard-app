// Global event system for auth-related events
let globalLogout = null;

export const setLogoutHandler = (logoutFn) => {
  globalLogout = logoutFn;
};

export const clearLogoutHandler = () => {
  globalLogout = null;
};

export const handleTokenExpiry = async () => {
  if (globalLogout) {
    await globalLogout();
  }
};