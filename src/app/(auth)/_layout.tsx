import { Header } from "@/components/header";
import { useAuth } from "@/hooks/use-auth";
import { Redirect, Stack } from "expo-router";

export default function Layout() {
  const { user } = useAuth();

  if (user.id) {
    return <Redirect href="/home" />;
  }

  return (
    <Stack initialRouteName="index">
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen
        name="forgot-my-password"
        options={{ header: () => <Header /> }}
      />
      <Stack.Screen
        name="token-confirmation/[...values]"
        options={{ header: () => <Header /> }}
      />
      <Stack.Screen
        name="reset-password/[...values]"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}
