import { Text } from "@/components/ui/text";
import { useSettings } from "@/hooks/use-settings";
import { sizes } from "@/shared/theme";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { HeaderBackButton } from "./header-back-button";

interface HeaderProps {
  name?: string;
  hasBackButton?: boolean;
  canGoBack?: boolean;
}

export function Header({
  name,
  hasBackButton = true,
  canGoBack = true,
}: HeaderProps) {
  const { colors } = useSettings();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flexDirection: "column",
        backgroundColor: colors.white,
        paddingTop: insets.top,
        paddingHorizontal: sizes[6],
        paddingBottom: sizes[2],
        gap: sizes[4],
      }}
    >
      <HeaderBackButton hasBackButton={hasBackButton} canGoBack={canGoBack} />

      {name && (
        <Text fontSize="lg" fontWeight="heading">
          {name}
        </Text>
      )}
    </View>
  );
}
