import { FormsWrapper } from "@/components/(auth)/forms-wrapper";
import { RegisterAccountForms } from "@/components/(auth)/register-account-forms";
import { ScreenWrapper } from "@/components/screen-wrapper";
import { Button } from "@/components/ui/button";
import { TextButton } from "@/components/ui/text-button";
import { UserController } from "@/controllers/user.controller";
import {
  RegisterAccountFormsProps,
  registerAccountFormsSchema,
} from "@/shared/schemas/auth/register-account-forms.schema";
import { sizes } from "@/shared/theme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

export default function Page() {
  const router = useRouter();

  const methods = useForm<RegisterAccountFormsProps>({
    resolver: zodResolver(registerAccountFormsSchema),
  });
  const { handleSubmit, reset } = methods;

  const [isLoading, setIsLoading] = useState(false);

  async function handleRegisterAccount(dataForms: RegisterAccountFormsProps) {
    setIsLoading(true);

    try {
      await UserController.create(dataForms);

      router.push(`/token-confirmation/${dataForms.email}/new`);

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
        overflow: "hidden",
      }}
    >
      <FormsWrapper
        title="register_forms_title"
        description="register_forms_description"
        keyboardVerticalOffset={-20}
      >
        <FormProvider {...methods}>
          <RegisterAccountForms />
          <Button
            text="create_account"
            icon="PersonPlus"
            onPress={handleSubmit(handleRegisterAccount)}
            isLoading={isLoading}
            style={{ width: "100%" }}
          />
          <TextButton
            leftText="have_account"
            text="do_login"
            fontColor="lotusGoldLight"
            onPress={() => router.back()}
          />
        </FormProvider>
      </FormsWrapper>
    </ScreenWrapper>
  );
}
