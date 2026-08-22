import { create } from 'zustand'

interface AuthState {
  accessToken: string | null
  setAccessToken: (token: string | null) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  // Initialize from localStorage to persist across refresh
  accessToken: localStorage.getItem('access_token'),

  setAccessToken: (token) => {
    if (token) {
      localStorage.setItem('access_token', token)
    } else {
      localStorage.removeItem('access_token')
    }
    set({ accessToken: token })
  },

  clearAuth: () => {
    localStorage.removeItem('access_token')
    set({ accessToken: null })
  },
}))
