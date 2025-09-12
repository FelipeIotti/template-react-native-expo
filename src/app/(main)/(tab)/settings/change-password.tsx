import { ChangePasswordForms } from "@/components/(main)/(tab)/settings/change-password-forms";
import { ScreenWrapper } from "@/components/screen-wrapper";
import { Button } from "@/components/ui/button";
import {
  ResetMyPasswordFormsProps,
  resetMyPasswordSchema,
} from "@/shared/schemas/auth/reset-my-password.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { View } from "react-native";

export default function Page() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const methods = useForm<ResetMyPasswordFormsProps>({
    mode: "onChange",
    resolver: zodResolver(resetMyPasswordSchema),
  });
  const { handleSubmit, reset } = methods;

  async function handleChangePassword(data: ResetMyPasswordFormsProps) {
    setIsLoading(true);
    try {
      // await UserController.updatePassword({
      //   password: data.password,
      //   password_confirmation: data.confirm_password,
      // });
      reset();
    } finally {
      setIsLoading(false);
      router.back();
    }
  }

  return (
    <ScreenWrapper>
      <View style={{ gap: 24 }}>
        <FormProvider {...methods}>
          <ChangePasswordForms />
        </FormProvider>
        <Button
          text="confirm"
          onPress={handleSubmit(handleChangePassword)}
          isLoading={isLoading}
        />
      </View>
    </ScreenWrapper>
  );
}
