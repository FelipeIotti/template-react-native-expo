import { useAuth } from "@/hooks/use-auth";
import { Redirect, Stack } from "expo-router";

export default function Layout() {
  const { user } = useAuth();

  if (!user.user_id) return <Redirect href="/" />;

  return (
    <Stack
      initialRouteName="(tab)"
      screenOptions={() => ({ headerShown: false })}
    >
      <Stack.Screen name="(tab)" />
    </Stack>
  );
}
