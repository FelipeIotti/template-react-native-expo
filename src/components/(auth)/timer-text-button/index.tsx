import { Text } from "@/components/ui/text";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { TouchableOpacity } from "react-native";

interface TextButtonProps {
  onPress: () => void;
}

export function TimerTextButton({ onPress }: TextButtonProps) {
  const { t } = useTranslation();
  const [timeLeft, setTimeLeft] = useState(60);
  const [timerActive, setTimerActive] = useState(false);

  function startTimer() {
    setTimerActive(true);
    setTimeLeft(60);
    const timerInterval = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    setTimeout(() => {
      clearInterval(timerInterval);
      setTimerActive(false);
    }, 60000);
  }
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={() => {
        onPress();
        startTimer();
      }}
      disabled={timerActive}
    >
      <Text
        fontColor="primary"
        style={{ opacity: timerActive ? 0.6 : 1 }}
        textCenter
      >
        {timerActive
          ? t("resend_code") + " " + `( ${timeLeft}s )`
          : t("resend_code")}
      </Text>
    </TouchableOpacity>
  );
}
