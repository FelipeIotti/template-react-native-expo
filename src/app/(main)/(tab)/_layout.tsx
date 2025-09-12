import { Icon } from "@/components/ui/icon";
import { useAuth } from "@/hooks/use-auth";
import { useSettings } from "@/hooks/use-settings";
import { fontFamilies, fontSizes } from "@/shared/theme/font";
import { Redirect, Tabs } from "expo-router";

export default function MainLayout() {
  const { user } = useAuth();
  const { colors } = useSettings();

  if (!user.user_id) return <Redirect href="/" />;

  return (
    <Tabs
      initialRouteName="home/index"
      screenOptions={{
        tabBarShowLabel: false,
        tabBarActiveTintColor: colors.secondary,
        tabBarInactiveTintColor: colors.placeholder,
        tabBarStyle: {
          paddingTop: 8,
          height: 80,
          backgroundColor: colors.white,
          borderTopWidth: 1,
          borderColor: colors.border,
        },
        headerTitleAlign: "center",
        headerTitleStyle: {
          color: colors.text,
          fontSize: fontSizes.md,
          fontFamily: fontFamilies.headingCinzel,
        },
        headerStyle: {
          backgroundColor: colors.white,
          borderBottomWidth: 0,
          shadowOpacity: 0,
          elevation: 0,
        },
      }}
    >
      <Tabs.Screen
        name="home/index"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Icon name="HomeLine" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Icon name="ToolsFill" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
