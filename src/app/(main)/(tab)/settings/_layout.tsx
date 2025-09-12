import { HeaderBackButton } from "@/components/header/header-back-button";
import { useSettings } from "@/hooks/use-settings";
import { fontFamilies, fontSizes } from "@/shared/theme/font";
import { Stack } from "expo-router";
import { useTranslation } from "react-i18next";

export default function Layout() {
  const { colors } = useSettings();
  const { t } = useTranslation();
  return (
    <Stack
      initialRouteName="index"
      screenOptions={() => ({
        headerShown: true,
        headerTitleAlign: "center",
        headerBackTitleVisible: false,
        headerTitleStyle: {
          color: colors.text,
          fontSize: fontSizes.md,
          fontFamily: fontFamilies.headingCinzel,
        },
        headerStyle: {
          backgroundColor: colors.background,
          borderBottomWidth: 0,
          shadowOpacity: 0,
          elevation: 0,
        },
        headerShadowVisible: false,
      })}
    >
      <Stack.Screen
        name="index"
        options={() => ({
          headerTitle: t("profile_settings"),
        })}
      />
      <Stack.Screen
        name="change-password"
        options={() => ({
          headerTitle: t("change_password"),
          headerLeft: () => <HeaderBackButton />,
        })}
      />
    </Stack>
  );
}
