import { useSettings } from "@/hooks/use-settings";
import { sizes } from "@/shared/theme";
import { View } from "react-native";
import { Icon } from "../../icon";
import { Text } from "../../text";

interface PasswordStrengthItemProps {
  colorState: boolean;
  text: string;
}

export function PasswordStrengthItem({
  colorState,
  text,
}: PasswordStrengthItemProps) {
  const { colors } = useSettings();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: sizes[2],
      }}
    >
      {colorState ? (
        <View
          style={{
            height: sizes[4],
            width: sizes[4],
            borderRadius: 999,
            backgroundColor: colors.green,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="CheckFill" color="white" size={sizes[2]} />
        </View>
      ) : (
        <View
          style={{
            height: sizes[4],
            width: sizes[4],
            borderWidth: 2,
            borderRadius: 999,
            borderColor: colors.sacredDark,
            backgroundColor: colors.sacredDark,
          }}
        ></View>
      )}
      <Text fontSize="sm" fontColor={colorState ? "green" : "text"}>
        {text}
      </Text>
    </View>
  );
}
