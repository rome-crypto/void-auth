import { create } from 'zustand';
import { authenticate, STORAGE_KEY } from '../auth';

type AuthState = {
  isLoading: boolean;
  message: string;
  isSuccess: boolean;
  setMessage: (message: string, isSuccess?: boolean) => void;
  login: (
    email: string,
    password: string,
    remember: boolean,
  ) => Promise<boolean>;
};

export const useAuthStore = create<AuthState>((set) => ({
  isLoading: false,
  message: '',
  isSuccess: false,

  setMessage: (message, isSuccess = false) => set({ message, isSuccess }),

  login: async (email, password, remember) => {
    set({ isLoading: true, message: '', isSuccess: false });

    await new Promise((resolve) => window.setTimeout(resolve, 1000));
    const isAuthenticated = authenticate(email, password);

    if (isAuthenticated) {
      let message = 'Авторизация успешна. Добро пожаловать!';
      try {
        if (remember) {
          localStorage.setItem(STORAGE_KEY, email);
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
      } catch {
        message = 'Авторизация успешна. Не удалось изменить сохранённую почту.';
      }

      set({ message, isSuccess: true });
    } else {
      set({
        message: 'Не удалось выполнить вход.',
        isSuccess: false,
      });
    }

    set({ isLoading: false });
    return isAuthenticated;
  },
}));
