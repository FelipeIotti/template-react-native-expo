import { Text } from "@/components/ui/text";
import { useSettings } from "@/hooks/use-settings";
import { sizes } from "@/shared/theme";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { HeaderBackButton } from "./header-back-button";

interface HeaderProps {
  title?: string;
  hasBackButton?: boolean;
  canGoBack?: boolean;
}

export function Header({
  title,
  hasBackButton = true,
  canGoBack = true,
}: HeaderProps) {
  const { colors } = useSettings();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.sacredDarkLight,
        paddingTop: insets.top,
        paddingHorizontal: sizes[6],
        gap: sizes[1],
        borderBottomColor: colors.border,
        borderBottomWidth: 1,
        borderStyle: "solid",
      }}
    >
      <HeaderBackButton hasBackButton={hasBackButton} canGoBack={canGoBack} />

      {title && (
        <Text fontSize="lg" fontWeight="headingCinzel" fontColor="foreground">
          {title}
        </Text>
      )}
    </View>
  );
}
