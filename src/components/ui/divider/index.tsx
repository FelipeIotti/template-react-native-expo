import { useSettings } from "@/hooks/use-settings";
import { Colors } from "@/shared/theme/types/colors-types";

import { View, ViewProps, ViewStyle } from "react-native";

interface DividerProps extends ViewProps {
  color?: Colors;
  width?: "1" | "2" | "3" | "4";
  orientation?: "horizontal" | "vertical";
}
export function Divider({
  color = "border",
  width = "2",
  orientation = "horizontal",
  style,
  ...rest
}: DividerProps) {
  const { colors } = useSettings();

  const customStyles: ViewStyle = {
    width: orientation === "horizontal" ? "100%" : Number(width),
    height: orientation === "horizontal" ? Number(width) : "100%",
    backgroundColor: colors[color],
  };

  return <View style={[customStyles, style]} {...rest} />;
}
