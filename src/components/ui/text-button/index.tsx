import { sizes } from "@/shared/theme";
import { Colors } from "@/shared/theme/types/colors-types";
import { FontType } from "@/shared/theme/types/font-types";
import {
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from "react-native";
import { Text } from "../text";

interface TextButtonProps extends TouchableOpacityProps {
  text: string;
  leftText?: string;
  rightText?: string;
  fontWeight?: FontType;
  fontColor?: Colors;
}

export function TextButton({
  text,
  fontWeight = "headingJosefinSans",
  fontColor = "mysticPurpleLight",
  leftText,
  rightText,
  style,
  ...rest
}: TextButtonProps) {
  const baseStyle: ViewStyle = {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: sizes[2],
  };

  return (
    <TouchableOpacity activeOpacity={0.6} style={[baseStyle, style]} {...rest}>
      {leftText && (
        <Text fontColor={"secondary"} fontWeight={"bodyLora"}>
          {leftText}
        </Text>
      )}
      <Text fontColor={fontColor} fontWeight={fontWeight}>
        {text}
      </Text>
      {rightText && (
        <Text fontColor={"secondary"} fontWeight={fontWeight}>
          {rightText}
        </Text>
      )}
    </TouchableOpacity>
  );
}
