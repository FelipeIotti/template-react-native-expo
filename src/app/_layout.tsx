import { ErrorComponent } from "@/components/error-component";
import { Providers } from "@/providers";
import * as Linking from "expo-linking";
import * as Notifications from "expo-notifications";
import { ErrorBoundaryProps, SplashScreen, useRouter } from "expo-router";
import { useEffect } from "react";
import "react-native-gesture-handler";
import "react-native-reanimated";
import "../../i18n.config";
import { App } from "../components/(main)/app";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  return <ErrorComponent error={error} retry={retry} />;
}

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
  }, []);

  return (
    <Providers>
      <App />
    </Providers>
  );
}
