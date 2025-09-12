import { useSettings } from "@/hooks/use-settings";
import { buttonSizes, sizes } from "@/shared/theme";
import { Colors } from "@/shared/theme/types/colors-types";
import { Sizes } from "@/shared/theme/types/sizes-types";
import { LinearGradient } from "expo-linear-gradient";
import {
  ActivityIndicator,
  AnimatableNumericValue,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from "react-native";
import { Icon, IconNameType } from "../icon";
import { Text } from "../text";

interface ButtonProps extends TouchableOpacityProps {
  text: string;
  icon?: IconNameType;
  type?: Colors;
  size?: Sizes;
  isOutlined?: boolean;
  isLoading?: boolean;
  isDisabled?: boolean;
  borderRadius?: AnimatableNumericValue;
  textButtonColor?: Colors;
  backgroundColors?: Colors | [Colors, Colors];
}

export function Button({
  text,
  icon,
  isDisabled = false,
  isLoading = false,
  isOutlined = false,
  type = "primary",
  size = "md",
  borderRadius = 10,
  textButtonColor = "sacredDark",
  backgroundColors = ["lotusGoldLight", "mysticPurpleLight"],
  style,
  ...rest
}: ButtonProps) {
  const { colors } = useSettings();

  const customStyle: ViewStyle = {
    paddingVertical: buttonSizes[size],
    paddingHorizontal: sizes[4],
    justifyContent: "center",
    alignItems: "center",
    borderRadius,
    opacity: isDisabled ? 0.6 : 1,
  };

  const gradientColors = isOutlined
    ? (["transparent", "transparent"] as const)
    : Array.isArray(backgroundColors)
    ? (backgroundColors.map((c) => colors[c]) as [string, string])
    : ([colors[backgroundColors], colors[backgroundColors]] as const);

  return (
    <TouchableOpacity
      disabled={isLoading || isDisabled}
      activeOpacity={0.6}
      style={{ width: "100%" }}
      {...rest}
    >
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[customStyle, style]}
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
              gap: sizes[3],
            }}
          >
            {icon && (
              <Icon name={icon} size={sizes[4]} color={textButtonColor} />
            )}

            <Text
              fontColor={isOutlined ? type : textButtonColor}
              fontSize={size}
              fontWeight="bodyJosefinSans"
              style={{
                opacity: customStyle.opacity,
              }}
            >
              {text}
            </Text>
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}
