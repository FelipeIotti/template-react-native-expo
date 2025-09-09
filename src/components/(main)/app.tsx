import { NotificationsController } from "@/controllers/notifications.controller";
import { useApiInterceptor } from "@/hooks/use-interceptor";
import { useSettings } from "@/hooks/use-settings";
import { clearFileSystemCache } from "@/shared/utils/clear-cache";
import {
  Cinzel_400Regular,
  Cinzel_700Bold,
  useFonts,
} from "@expo-google-fonts/cinzel";
import { Slot, SplashScreen } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";

export const unstable_settings = {
  initialRouteName: "(auth)",
};

export function App() {
  const { theme } = useSettings();
  const [fontsLoaded] = useFonts({
    Cinzel_400Regular,
    Cinzel_700Bold,
  });

  useApiInterceptor();

  useEffect(() => {
    if (fontsLoaded) {
      async function init() {
        await clearFileSystemCache();
        await NotificationsController.setAndroidNotificationChannel();
      }
      init();
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }
  return (
    <>
      <StatusBar style={theme === "light" ? "dark" : "dark"} />
      <Slot initialRouteName="(auth)" />
    </>
  );
}
