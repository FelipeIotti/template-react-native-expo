import { Header } from "@/components/header";
import { useAuth } from "@/hooks/use-auth";
import { Redirect, Stack } from "expo-router";

export default function Layout() {
  const { user } = useAuth();

  if (user.user_id) {
    return <Redirect href="/home" />;
  }

  return (
    <Stack initialRouteName="index">
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen
        name="forgot-my-password"
        options={{
          header: () => <Header title="recover_password" canGoBack />,
        }}
      />
      <Stack.Screen
        name="token-confirmation/[...values]"
        options={{
          header: () => <Header title="recover_password" canGoBack />,
        }}
      />
      <Stack.Screen
        name="reset-password/[...values]"
        options={{
          header: () => <Header title="redefine_password" canGoBack />,
        }}
      />
      <Stack.Screen
        name="register-account"
        options={{
          header: () => <Header title="create_new_account" canGoBack />,
        }}
      />
    </Stack>
  );
}
