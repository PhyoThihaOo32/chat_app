import { create } from "zustand";

export const useAuthStore = create((set) => ({
  authUser: { name: "john", _id: 1, age: 25 },
  isLoggedIn: false,

  login: () => {
    console.log("Logged In.");
    set({ isLoggedIn: true });
  },
}));
