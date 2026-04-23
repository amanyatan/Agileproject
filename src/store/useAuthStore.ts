import { create } from 'zustand';
import { UserProfile } from '@/types';

interface AuthState {
  user: any | null;
  profile: UserProfile | null;
  setAuth: (user: any | null, profile: UserProfile | null) => void;
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  profile: null,
  isLoading: true,
  setAuth: (user, profile) => set({ user, profile, isLoading: false }),
  setIsLoading: (isLoading) => set({ isLoading }),
}));
