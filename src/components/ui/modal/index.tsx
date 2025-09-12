import { useSettings } from "@/hooks/use-settings";
import { shadow, sizes } from "@/shared/theme";
import { Colors } from "@/shared/theme/types/colors-types";
import { ReactNode, useState } from "react";
import {
  Modal as ModalReact,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Button } from "../button";
import { Icon } from "../icon";
import { Text } from "../text";

interface ModalProps {
  show: boolean;
  setShow: (value: boolean) => void;
  title: string;
  children: ReactNode;
  onConfirm?: () => void | Promise<any>;
  onCancel?: () => void;
  buttonConfirmType?: Colors;
  buttonCancelType?: Colors;
  textButtonConfirm?: string;
  textButtonCancel?: string;
}

export function Modal({
  show,
  setShow,
  title,
  children,
  onConfirm,
  onCancel,
  buttonConfirmType = "secondary",
  buttonCancelType = onConfirm ? "secondary" : "red",
  textButtonConfirm = "confirm",
  textButtonCancel = onConfirm ? "cancel" : "close",
}: ModalProps) {
  const { colors } = useSettings();
  const [loading, setLoading] = useState(false);

  async function handleConfirm() {
    try {
      setLoading(true);
      if (onConfirm) await onConfirm();
    } finally {
      setLoading(false);
    }
  }

  function handleClose() {
    onCancel && onCancel();
    setShow(false);
  }

  return (
    <ModalReact
      animationType="fade"
      transparent
      visible={show}
      onRequestClose={() => handleClose()}
    >
      <TouchableWithoutFeedback onPress={() => handleClose()}>
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0, 0, 0, 0.2)",
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: sizes[6],
          }}
        >
          <TouchableWithoutFeedback>
            <View
              style={{
                backgroundColor: colors.white,
                borderRadius: sizes[4],
                padding: sizes[6],
                gap: sizes[6],
                width: "100%",
                ...shadow,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: sizes[2],
                }}
              >
                <Text fontWeight="headingLora" style={{ maxWidth: "85%" }}>
                  {title}
                </Text>

                <TouchableOpacity
                  activeOpacity={0.6}
                  onPress={() => handleClose()}
                  style={{ padding: 8 }}
                >
                  <Icon name={"CloseFill"} color="gray3" size={14} />
                </TouchableOpacity>
              </View>

              {children}

              <View style={{ flexDirection: "row", gap: sizes[3] }}>
                <Button
                  text={textButtonCancel}
                  type={buttonCancelType}
                  onPress={() => handleClose()}
                  borderRadius={8}
                  isDisabled={loading}
                  style={{ flex: 1 }}
                />

                {onConfirm && (
                  <Button
                    text={textButtonConfirm}
                    type={buttonConfirmType}
                    textButtonColor="text"
                    onPress={handleConfirm}
                    borderRadius={8}
                    isLoading={loading}
                    style={{ flex: 1 }}
                  />
                )}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </ModalReact>
  );
}
