import { FormsWrapper } from "@/components/(auth)/forms-wrapper";
import { ScreenWrapper } from "@/components/screen-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/forms/input";
import { AuthenticateController } from "@/controllers/authenticate.controller";
import {
  ForgotMyPasswordFormsProps,
  forgotMyPasswordSchema,
} from "@/shared/schemas/auth/forgot-my-password.schema";
import { sizes } from "@/shared/theme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

export default function Page() {
  const router = useRouter();

  const methods = useForm<ForgotMyPasswordFormsProps>({
    resolver: zodResolver(forgotMyPasswordSchema),
  });

  const { handleSubmit, reset } = methods;

  const [isLoading, setIsLoading] = useState(false);

  async function handleForgotPassword(dataForms: ForgotMyPasswordFormsProps) {
    setIsLoading(true);
    try {
      await AuthenticateController.sendResetPassword(dataForms);

      router.navigate(`/token-confirmation/${dataForms.email}/password`);

      reset();
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <ScreenWrapper
      style={{
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        gap: sizes[8],
      }}
    >
      <FormsWrapper
        icon="Envelope"
        title="forgot_your_password"
        description="forgot_your_password_description"
        keyboardVerticalOffset={250}
      >
        <FormProvider {...methods}>
          <Input
            label="email"
            placeholder="type_email_recover"
            name="email"
            keyboardType="email-address"
          />
          <Button
            text="send_token"
            icon="Send"
            onPress={handleSubmit(handleForgotPassword)}
            isLoading={isLoading}
            style={{ width: "100%" }}
          />
        </FormProvider>
      </FormsWrapper>
    </ScreenWrapper>
  );
}
