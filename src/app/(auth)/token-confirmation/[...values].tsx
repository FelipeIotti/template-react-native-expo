import { FormsWrapper } from "@/components/(auth)/forms-wrapper";
import { TimerTextButton } from "@/components/(auth)/timer-text-button";
import { ScreenWrapper } from "@/components/screen-wrapper";
import { Button } from "@/components/ui/button";
import { InputPin } from "@/components/ui/forms/input-pin";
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
  const type = values[1];

  const [isLoadingSendEmail, setIsLoadingSendEmail] = useState(false);
  const [isLoadingSendCode, setIsLoadingSendCode] = useState(false);
  const [code, setCode] = useState("");

  async function handleConfirmCode() {
    setIsLoadingSendCode(true);
    try {
      if (type === "password") {
        await AuthenticateController.verifyResetToken({ email, token: code });
        router.replace(`/reset-password/${code}`);
      } else {
        await AuthenticateController.verifyEmailConfirmation({
          token: code,
        });
        router.replace(`/`);
      }
    } finally {
      setIsLoadingSendCode(false);
    }
  }

  async function handleResendSendEmailRequest() {
    setIsLoadingSendEmail(true);
    try {
      if (type === "password") {
        await AuthenticateController.sendResetPassword({ email });
      } else {
        await AuthenticateController.resendEmailConfirmation({ email });
      }
    } finally {
      setIsLoadingSendEmail(false);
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
      >
        <InputPin onChange={(value) => setCode(value)} />
        <Button
          text="verify_code"
          onPress={async () => await handleConfirmCode()}
          isLoading={isLoadingSendEmail}
          isDisabled={code.length < 6 || isLoadingSendCode}
          style={{ width: "100%" }}
        />
        <View style={{ alignItems: "center", gap: sizes[1] }}>
          <Text>code_send_to</Text>
          <Text fontColor="lotusGoldLight">{email}</Text>
        </View>
        <TimerTextButton onPress={handleResendSendEmailRequest} />
      </FormsWrapper>
    </ScreenWrapper>
  );
}
