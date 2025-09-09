import { useSettings } from "@/hooks/use-settings";
import { buttonSizes, sizes } from "@/shared/theme";
import { Colors } from "@/shared/theme/types/colors-types";
import {
  ActivityIndicator,
  AnimatableNumericValue,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";
import { Icon, IconNameType } from "../icon";
import { Text } from "../text";

interface ButtonProps extends TouchableOpacityProps {
  text: string;
  icon?: IconNameType;
  type?: Colors;
  size?: "sm" | "md";
  isOutlined?: boolean;
  isLoading?: boolean;
  isDisabled?: boolean;
  borderRadius?: AnimatableNumericValue;
  textButtonColor?: Colors;
}

export function Button({
  text,
  icon,
  isDisabled = false,
  isLoading = false,
  isOutlined = false,
  type = "primary",
  size = "md",
  borderRadius = 30,
  textButtonColor = "white",
  style,
  ...rest
}: ButtonProps) {
  const { colors } = useSettings();

  const customStyle = {
    backgroundColor: isOutlined ? "transparent" : colors[type],
    opacity: isDisabled ? 0.6 : 1,
    paddingVertical: buttonSizes[size],
    paddingHorizontal: sizes[4],
    borderWidth: 1,
    borderColor: colors[type],
    borderRadius,
  };

  return (
    <TouchableOpacity
      style={[customStyle, style]}
      disabled={isLoading || isDisabled}
      activeOpacity={0.6}
      {...rest}
    >
      {isLoading ? (
        <ActivityIndicator
          color={isOutlined ? colors[type] : colors.white}
          size={"small"}
        />
      ) : (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: sizes[2],
          }}
        >
          {icon && <Icon name={icon} size={sizes[4]} color="darkWhite" />}

          <Text
            fontColor={isOutlined ? type : textButtonColor}
            fontSize={size}
            fontWeight="heading"
            style={{
              opacity: customStyle.opacity,
            }}
          >
            {text}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
