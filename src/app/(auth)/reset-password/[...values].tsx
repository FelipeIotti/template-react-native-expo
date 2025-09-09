import { NewPasswordForms } from "@/components/(auth)/new-password-forms";
import { ScreenWrapper } from "@/components/screen-wrapper";
import { Button } from "@/components/ui/button";
import { KeyboardAvoidingView } from "@/components/ui/keyboard-avoiding-view";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/use-auth";
import {
  ResetMyPasswordFormsProps,
  resetMyPasswordSchema,
} from "@/shared/schemas/auth/reset-my-password-schema";
import { sizes } from "@/shared/theme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { View } from "react-native";

export default function Page() {
  const { user, updateUser } = useAuth();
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
          password_confirmation: data.confirm_password,
          reset_code: String(reset_code),
        };

        // await AuthenticateController.resetPassword(body);
        router.replace("/");
      }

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
            gap: sizes[8],
          }}
        >
          <Text
            fontColor="secondary"
            fontSize="lg"
            fontWeight="heading"
            textCenter
          >
            register_new_password
          </Text>

          <FormProvider {...methods}>
            <NewPasswordForms />
          </FormProvider>

          <Button
            text={"enter"}
            onPress={handleSubmit(handleNewPassword)}
            isLoading={isLoading}
          />
        </View>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}
