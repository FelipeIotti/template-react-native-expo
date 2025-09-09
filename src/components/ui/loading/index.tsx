import { useSettings } from "@/hooks/use-settings";
import { Colors } from "@/shared/theme/types/colors-types";
import { ActivityIndicator, View, ViewProps, ViewStyle } from "react-native";

interface LoadingProps extends ViewProps {
  size?: "small" | "large" | number;
  color?: Colors;
}

export function Loading({
  size = "small",
  color = "primary",
  style,
  ...rest
}: LoadingProps) {
  const { colors } = useSettings();

  const customStyle: ViewStyle = {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  };

  return (
    <View style={[style, customStyle]} {...rest}>
      <ActivityIndicator color={colors[color]} size={size} />
    </View>
  );
}
