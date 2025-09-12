import { NotificationsController } from "@/controllers/notifications.controller";
import { useApiInterceptor } from "@/hooks/use-interceptor";
import { useSettings } from "@/hooks/use-settings";
import {
  Cinzel_400Regular,
  Cinzel_700Bold,
  useFonts,
} from "@expo-google-fonts/cinzel";
import {
  JosefinSans_400Regular,
  JosefinSans_700Bold,
} from "@expo-google-fonts/josefin-sans";
import { Lora_400Regular, Lora_700Bold } from "@expo-google-fonts/lora";
import { ErrorBoundaryProps, Slot, SplashScreen } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { ErrorComponent } from "./error-component";

export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  return <ErrorComponent error={error} retry={retry} />;
}

export const unstable_settings = {
  initialRouteName: "(auth)",
};

export function App() {
  const { theme } = useSettings();
  const [fontsLoaded] = useFonts({
    Cinzel_400Regular,
    Cinzel_700Bold,
    Lora_400Regular,
    Lora_700Bold,
    JosefinSans_400Regular,
    JosefinSans_700Bold,
  });

  useApiInterceptor();

  useEffect(() => {
    if (fontsLoaded) {
      async function init() {
        // await clearFileSystemCache();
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
      <StatusBar style={theme} />
      <Slot initialRouteName="(auth)" />
    </>
  );
}
