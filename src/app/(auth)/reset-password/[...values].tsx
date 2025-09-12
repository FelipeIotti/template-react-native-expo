import { FormsWrapper } from "@/components/(auth)/forms-wrapper";
import { NewPasswordForms } from "@/components/(auth)/new-password-forms";
import { ScreenWrapper } from "@/components/screen-wrapper";
import { Button } from "@/components/ui/button";
import { AuthenticateController } from "@/controllers/authenticate.controller";
import {
  ResetMyPasswordFormsProps,
  resetMyPasswordSchema,
} from "@/shared/schemas/auth/reset-my-password.schema";
import { sizes } from "@/shared/theme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

export default function Page() {
  const router = useRouter();
  const { values } = useLocalSearchParams();
  const reset_code = JSON.parse(values[0]);

  const methods = useForm<ResetMyPasswordFormsProps>({
    resolver: zodResolver(resetMyPasswordSchema),
    mode: "onChange",
  });

  const { handleSubmit, reset } = methods;

  const [isLoading, setIsLoading] = useState(false);

  async function handleNewPassword(data: ResetMyPasswordFormsProps) {
    setIsLoading(true);

    try {
      if (reset_code) {
        const body = {
          password: data.password,
          password_confirmation: data.password_confirmation,
          token: String(reset_code),
        };

        await AuthenticateController.resetPassword(body);
        router.replace("/");
      }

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
        icon="Key"
        title="new_password"
        description="register_new_password_description"
      >
        <FormProvider {...methods}>
          <NewPasswordForms />
          <Button
            icon="CheckFill"
            text={"redefine_password"}
            onPress={handleSubmit(handleNewPassword)}
            isLoading={isLoading}
          />
        </FormProvider>
      </FormsWrapper>
    </ScreenWrapper>
  );
}
