import { SignInForms } from "@/components/(auth)/sign-in-forms";
import { ScreenWrapper } from "@/components/screen-wrapper";
import { Button } from "@/components/ui/button";
import { KeyboardAvoidingView } from "@/components/ui/keyboard-avoiding-view";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/use-auth";
import {
  SignInFormsProps,
  signInSchema,
} from "@/shared/schemas/auth/sign-in-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { TouchableOpacity, View } from "react-native";

export default function Page() {
  const { updateUser } = useAuth();
  const router = useRouter();

  const methods = useForm<SignInFormsProps>({
    resolver: zodResolver(signInSchema),
  });
  const { handleSubmit, reset } = methods;

  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin(data: SignInFormsProps) {
    setIsLoading(true);

    try {
      // const expoToken = await NotificationsController.getExpoPushToken();

      // const { user, token } = await AuthenticateController.login({
      //   email: data.email,
      //   password: data.password,
      //   expoToken,
      // });
      const token = "token";
      const user = {
        id: 1,
        name: "Felipe Iotti",
        email: "email@email.com",
      };

      await updateUser({ ...user }, token);

      reset();
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <ScreenWrapper>
      <KeyboardAvoidingView behavior={"padding"}>
        <View
          style={{
            height: "100%",
            justifyContent: "center",
          }}
        >
          <Text
            fontColor="secondary"
            fontSize="lg"
            fontWeight="heading"
            textCenter
            style={{
              marginBottom: 40,
            }}
          >
            log_in
          </Text>

          <FormProvider {...methods}>
            <SignInForms />
          </FormProvider>

          <View
            style={{
              width: "100%",
              alignItems: "flex-end",
              marginTop: 8,
              marginBottom: 32,
            }}
          >
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => router.navigate("/forgot-my-password")}
            >
              <Text fontColor="primary">forgot_password</Text>
            </TouchableOpacity>
          </View>
          <Button
            text="do_login"
            onPress={handleSubmit(handleLogin)}
            isLoading={isLoading}
          />
        </View>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}
