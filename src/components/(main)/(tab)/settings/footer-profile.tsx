import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Text } from "@/components/ui/text";

import { useAuth } from "@/hooks/use-auth";
import { sizes } from "@/shared/theme";
import * as Application from "expo-application";
import { useState } from "react";
import { View } from "react-native";

export function FooterProfile() {
  const { signOut } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const appVersion = Application.nativeApplicationVersion;
  return (
    <View style={{ gap: sizes[2], marginBlock: sizes[4] }}>
      <Button
        text="logout_session"
        isOutlined
        type="red"
        borderRadius={8}
        onPress={() => setShowModal(true)}
      />

      <Text
        fontWeight="headingLora"
        translationParams={{ value: appVersion ?? 0 }}
      >
        version
      </Text>

      <Modal
        show={showModal}
        setShow={setShowModal}
        title="logout_session"
        onConfirm={async () => {
          await signOut();
          setShowModal(false);
        }}
      >
        <Text>logout_session_description</Text>
      </Modal>
    </View>
  );
}
