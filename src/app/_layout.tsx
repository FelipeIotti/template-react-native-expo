import { Providers } from "@/providers";
import * as Linking from "expo-linking";
import * as Notifications from "expo-notifications";
import { SplashScreen, useRouter } from "expo-router";
import { useEffect } from "react";
import "react-native-gesture-handler";
import "react-native-reanimated";
import "../../i18n.config";
import { App } from "../components/app";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();
  useEffect(() => {
    const notificationListener = Notifications.addNotificationReceivedListener(
      (notification) => {
        const path = notification.request.content.data.path as string;
        if (path) {
          Linking.openURL(path);
        }
      }
    );

    return () => {
      notificationListener.remove();
    };
  }, []);

  useEffect(() => {
    const subscription = Linking.addEventListener("url", () =>
      router.push("/")
    );
    return () => subscription.remove();
  });

  return (
    <Providers>
      <App />
    </Providers>
  );
}
