import { ReactNode } from "react";
import {
  Platform,
  KeyboardAvoidingView as ReactKeyboardAvoidingView,
  KeyboardAvoidingViewProps as ReactKeyboardAvoidingViewProps,
} from "react-native";

interface KeyboardAvoidingViewProps extends ReactKeyboardAvoidingViewProps {
  children: ReactNode;
}

export function KeyboardAvoidingView({
  children,
  style,
  ...rest
}: KeyboardAvoidingViewProps) {
  return (
    <ReactKeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "position" : "height"}
      style={[{ overflow: "hidden" }, style]}
      {...rest}
    >
      {children}
    </ReactKeyboardAvoidingView>
  );
}
