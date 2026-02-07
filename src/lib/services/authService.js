
// Mock Auth Service
export const USERS = {
  ADMIN: { id: 1, name: 'Apex Admin', role: 'APEX_ADMIN', email: 'admin@apex.com' },
  CLIENT: { id: 2, name: 'ABC Trucking', role: 'CLIENT', email: 'dispatch@abc.com' },
  DRIVER: { id: 3, name: 'John Doe', role: 'DRIVER', email: 'john@example.com' },
};

export const getCurrentUser = () => {
  // In a real app, this would get from session/token
  // Defaulting to Admin for dev
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('currentUser');
    if (stored) return JSON.parse(stored);
  }
  return USERS.ADMIN;
};

export const switchUser = (roleKey) => {
  if (USERS[roleKey]) {
    localStorage.setItem('currentUser', JSON.stringify(USERS[roleKey]));
    window.location.reload();
  }
};
