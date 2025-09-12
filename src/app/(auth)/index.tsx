import { FormsWrapper } from "@/components/(auth)/forms-wrapper";
import { SignInForms } from "@/components/(auth)/sign-in-forms";
import { ScreenWrapper } from "@/components/screen-wrapper";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { TextButton } from "@/components/ui/text-button";
import { AuthenticateController } from "@/controllers/authenticate.controller";
import { useAuth } from "@/hooks/use-auth";
import {
  SignInFormsProps,
  signInSchema,
} from "@/shared/schemas/auth/sign-in.schema";
import { sizes } from "@/shared/theme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { View } from "react-native";

export default function Page() {
  const { updateUser } = useAuth();
  const router = useRouter();

  const methods = useForm<SignInFormsProps>({
    resolver: zodResolver(signInSchema),
  });
  const { handleSubmit, reset } = methods;

  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin(dataForms: SignInFormsProps) {
    setIsLoading(true);

    try {
      // const expoToken = await NotificationsController.getExpoPushToken();

      const { data } = await AuthenticateController.login({
        email: dataForms.email,
        password: dataForms.password,
      });

      const { user, token } = data;

      await updateUser({ ...user }, token);

      reset();
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <ScreenWrapper
      scrollView
      style={{
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        gap: sizes[8],
      }}
    >
      <View style={{ gap: sizes[4] }}>
        <Text
          fontColor="foreground"
          fontSize="xl"
          fontWeight="headingCinzel"
          textCenter
        >
          log_in_title
        </Text>
        <Text fontSize="md" fontWeight="bodyLora" textCenter>
          log_in_title_description
        </Text>
      </View>

      <FormsWrapper title="forms_title" description="forms_description">
        <FormProvider {...methods}>
          <SignInForms />
        </FormProvider>

        <Button
          text="enter"
          icon="Stars"
          onPress={handleSubmit(handleLogin)}
          isLoading={isLoading}
          style={{ width: "100%" }}
        />
        <TextButton
          text="forgot_password"
          fontColor="mysticPurpleLight"
          fontWeight="headingJosefinSans"
          onPress={() => router.navigate("/forgot-my-password")}
        />

        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            gap: sizes[1],
          }}
        >
          <Text fontColor="white" fontSize="md">
            forms_dont_have_account
          </Text>
          <TextButton
            text="create_account"
            fontColor="primary"
            fontWeight="headingJosefinSans"
            onPress={() => router.navigate("/register-account")}
          />
        </View>
      </FormsWrapper>
    </ScreenWrapper>
  );
}
