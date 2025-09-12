import { Text } from "@/components/ui/text";
import { themeColors } from "@/shared/theme/colors";
import { Colors } from "@/shared/theme/types/colors-types";
import React, { createContext, ReactNode, useCallback, useState } from "react";
import { Animated, useAnimatedValue } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ToastProps {
  type?: "error" | "success" | "info";
  title: string;
  description?: string;
  duration?: number;
}

interface ToastContextProviderProps {
  children: ReactNode;
}

interface ToastContextProps {
  showToast: (props: ToastProps) => void;
}

export const ToastContext = createContext<ToastContextProps>(
  {} as ToastContextProps
);

export function ToastProvider({ children }: ToastContextProviderProps) {
  const [toast, setToast] = useState<ToastProps | null>(null);
  const [visible, setVisible] = useState(false);

  const opacity = useAnimatedValue(0);
  const insets = useSafeAreaInsets();

  const showToast = useCallback(
    ({
      title,
      description = undefined,
      type = "success",
      duration = 3000,
    }: ToastProps) => {
      setToast({ title, description, type });
      setVisible(true);

      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();

      setTimeout(() => handleClose(), duration);
    },
    []
  );

  function handleClose() {
    Animated.timing(opacity, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start(() => {
      setVisible(false);
      setToast(null);
    });
  }

  const toastColor = {
    success: themeColors.light.green,
    error: themeColors.light.red,
    info: themeColors.light.blue,
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {visible && toast && (
        <Animated.View
          style={[
            {
              position: "absolute",
              paddingVertical: 8,
              paddingHorizontal: 16,
              borderRadius: 8,
              shadowColor: themeColors.light.white,
              shadowOpacity: 0.3,
              shadowOffset: { width: 0, height: 2 },
              elevation: 5,
              zIndex: 1000,
              top: insets.top,
              alignSelf: "center",
              maxWidth: "80%",
            },
            {
              backgroundColor: toastColor[toast?.type!] as Colors,
            },
            { opacity },
          ]}
        >
          <Text fontWeight="headingLora" fontColor="white" textCenter>
            {toast.title}
          </Text>
          {toast?.description && (
            <Text fontWeight="headingLora" fontColor="white" textCenter>
              {toast.description}
            </Text>
          )}
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
}
