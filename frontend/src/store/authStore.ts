import { create } from 'zustand';
import { User, Role } from '../types';

interface AuthState {
  token: string | null;
  user: User | null;
  setAuth: (token: string, user: User) => void;
  logout: () => void;
  hasRole: (roles: Role[]) => boolean;
}

const SAVED_TOKEN = localStorage.getItem('token');
const SAVED_USER = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null;

export const useAuthStore = create<AuthState>((set, get) => ({
  token: SAVED_TOKEN,
  user: SAVED_USER,
  setAuth: (token, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    set({ token, user });
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ token: null, user: null });
  },
  hasRole: (roles) => {
    const user = get().user;
    if (!user) return false;
    return roles.includes(user.role);
  }
}));
