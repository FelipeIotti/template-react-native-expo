import { TimerTextButton } from "@/components/(auth)/timer-text-button";
import { ScreenWrapper } from "@/components/screen-wrapper";
import { Button } from "@/components/ui/button";
import { InputPin } from "@/components/ui/forms/input-pin";
import { KeyboardAvoidingView } from "@/components/ui/keyboard-avoiding-view";
import { Text } from "@/components/ui/text";
import { AuthenticateController } from "@/controllers/authenticate.controller";
import { sizes } from "@/shared/theme";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

export default function Page() {
  const router = useRouter();
  const { values } = useLocalSearchParams();
  const email = values[0];

  const [isLoading, setIsLoading] = useState(false);
  const [code, setCode] = useState("");

  async function handleConfirmCode() {
    router.replace(`/reset-password/${code}`);
  }

  async function handleResendSendEmailRequest() {
    setIsLoading(true);
    try {
      await AuthenticateController.forgotPassword(email);
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <ScreenWrapper>
      <KeyboardAvoidingView>
        <View
          style={{
            height: "100%",
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
            gap: sizes[6],
          }}
        >
          <Text
            fontColor="secondary"
            fontSize="lg"
            fontWeight="heading"
            textCenter
          >
            type_token
          </Text>

          <Text fontColor="gray1" textCenter>
            type_token_description
          </Text>

          <InputPin onChange={(value) => setCode(value)} />
          <Button
            text="confirm"
            onPress={async () => await handleConfirmCode()}
            isLoading={isLoading}
            isDisabled={code.length < 6}
            style={{ width: "100%" }}
          />
          <TimerTextButton onPress={handleResendSendEmailRequest} />
        </View>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}
