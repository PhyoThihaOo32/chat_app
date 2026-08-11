import { useAuthStore } from "../store/useAuthStore";

export const ChatPage = () => {
  const { logout } = useAuthStore();

  return (
    <button className="z-10" onClick={logout}>
      Logout
    </button>
  );
};
