import { useEffect } from "react";
import Echo from "laravel-echo";
import Pusher from "pusher-js";
import { useDispatch } from "react-redux";
import { useAuth } from "../context/AuthContext";
import { radiographApi } from "../redux/api/radiographApi";
import { STORAGE_KEYS } from "../config/constants/storageKeys";
import type { AppDispatch } from "../redux/store";

export function useClinicRadiographSync() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    const ownerId = user.role === "assistant" ? user.dentist_id : user.id;
    if (!ownerId) return;

    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (!token) return;

    (window as any).Pusher = Pusher;

    const echo = new Echo({
      broadcaster: "reverb",
      key: import.meta.env.VITE_REVERB_APP_KEY,
      wsHost: import.meta.env.VITE_REVERB_HOST,
      wsPort: import.meta.env.VITE_REVERB_PORT,
      wssPort: import.meta.env.VITE_REVERB_PORT,
      forceTLS: import.meta.env.VITE_REVERB_SCHEME === "https",
      enabledTransports: ["ws", "wss"],
      authEndpoint: `${import.meta.env.VITE_API_BASE_URL}/broadcasting/auth`,
      auth: {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      },
    });

    const channelName = `clinic.${ownerId}`;
    const channel = echo.private(channelName);

    const invalidate = () => {
      dispatch(radiographApi.util.invalidateTags(["Radiograph"]));
    };

    channel.listen(".RadiographUpdated", invalidate);
    channel.listen(".RadiographDeleted", invalidate);

    return () => {
      const state = (echo as any)?.connector?.pusher?.connection?.state;
      if (state === "connected") {
        echo.leave(channelName);
        window.setTimeout(() => echo.disconnect(), 0);
      } else {
        echo.disconnect();
        echo.leave(channelName);
      }
    };
  }, [user, dispatch]);
}

export default useClinicRadiographSync;
