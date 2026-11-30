import { create } from "zustand";
import { persist } from "zustand/middleware";
import api from "../api/client.js";

export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,

      setAuth: ({ user, token }) => set({ user, token }),

      clearAuth: () => set({ user: null, token: null }),

      login: async (email, password) => {
        const { data: res } = await api.post("/auth/login", {
          email,
          password,
        });
        set({ user: res.data.user, token: res.data.token });
      },

      register: async (username, email, password) => {
        const { data: res } = await api.post("/auth/register", {
          username,
          email,
          password,
        });
        set({ user: res.data.user, token: res.data.token });
      },

      logout: async () => {
        try {
          await api.post("/auth/logout");
        } catch {
          // Ignored; a failed or 401 logout must not keep the user signed in locally
        } finally {
          set({ user: null, token: null });
        }
      },
    }),
    {
      name: "venta-auth",
      partialize: (state) => ({ token: state.token, user: state.user }),
    },
  ),
);
