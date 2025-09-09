import { AuthContextProvider } from "@/contexts/auth-context";
import { SettingsContextProvider } from "@/contexts/settings-context";
import { ToastProvider } from "@/contexts/toast-context";
import { ReactNode } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <SettingsContextProvider>
          <ToastProvider>
            <AuthContextProvider>{children}</AuthContextProvider>
          </ToastProvider>
        </SettingsContextProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
