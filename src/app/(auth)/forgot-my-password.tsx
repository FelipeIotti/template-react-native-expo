import { ScreenWrapper } from "@/components/screen-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/forms/input";
import { KeyboardAvoidingView } from "@/components/ui/keyboard-avoiding-view";
import { Text } from "@/components/ui/text";
import {
  ForgotMyPasswordFormsProps,
  forgotMyPasswordSchema,
} from "@/shared/schemas/auth/forgot-my-password-schema";
import { sizes } from "@/shared/theme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { View } from "react-native";

export default function Page() {
  const router = useRouter();

  const methods = useForm<ForgotMyPasswordFormsProps>({
    resolver: zodResolver(forgotMyPasswordSchema),
  });

  const { handleSubmit, reset } = methods;

  const [isLoading, setIsLoading] = useState(false);

  async function handleForgotPassword(data: ForgotMyPasswordFormsProps) {
    setIsLoading(true);
    try {
      //await AuthenticateController.forgotPassword(data.email);

      router.navigate(`/token-confirmation/${data.email}`);

      reset();
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <ScreenWrapper>
      <KeyboardAvoidingView>
        <View
          style={{ height: "100%", justifyContent: "center", gap: sizes[6] }}
        >
          <Text
            fontColor="secondary"
            fontSize="lg"
            fontWeight="heading"
            textCenter
          >
            forgot_your_password
          </Text>

          <Text fontColor="gray1" textCenter>
            forgot_your_password_description
          </Text>

          <FormProvider {...methods}>
            <Input
              label="email"
              placeholder="type_email_recover"
              name="email"
              keyboardType="email-address"
            />
            <Button
              text="send_token"
              onPress={handleSubmit(handleForgotPassword)}
              isLoading={isLoading}
              style={{ width: "100%" }}
            />
          </FormProvider>
        </View>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}
