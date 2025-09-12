import { Icon, IconNameType } from "@/components/ui/icon";
import { KeyboardAvoidingView } from "@/components/ui/keyboard-avoiding-view";
import { Text } from "@/components/ui/text";
import { useSettings } from "@/hooks/use-settings";
import { sizes } from "@/shared/theme";
import { LinearGradient } from "expo-linear-gradient";
import { ReactNode } from "react";
import { ScrollView } from "react-native";

interface FormsWrapperProps {
  children: ReactNode;
  title: string;
  description: string;
  icon?: IconNameType;
  keyboardVerticalOffset?: number;
}

export function FormsWrapper({
  children,
  title,
  description,
  icon,
  keyboardVerticalOffset = 150,
}: FormsWrapperProps) {
  const { colors } = useSettings();
  return (
    <LinearGradient
      style={{
        width: "100%",
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: 8,
      }}
      colors={[colors.sacredDarkLight, colors.sacredDark]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView>
        <KeyboardAvoidingView
          behavior="position"
          style={{
            paddingInline: sizes[8],
            paddingBlock: sizes[12],
            alignItems: "center",
            justifyContent: "center",
            gap: sizes[6],
          }}
          contentContainerStyle={{
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            gap: sizes[6],
          }}
          keyboardVerticalOffset={keyboardVerticalOffset}
        >
          {icon && <Icon name={icon} color="lotusGoldLight" size={70} />}
          <Text
            fontColor="foreground"
            fontSize="lg"
            fontWeight="headingCinzel"
            textCenter
          >
            {title}
          </Text>
          <Text fontSize="md" fontWeight="bodyLora" textCenter>
            {description}
          </Text>
          {children}
        </KeyboardAvoidingView>
      </ScrollView>
    </LinearGradient>
  );
}
