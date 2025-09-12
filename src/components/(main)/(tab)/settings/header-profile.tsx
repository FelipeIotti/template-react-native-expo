import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/use-auth";
import { useSettings } from "@/hooks/use-settings";
import { getInitials } from "@/shared/utils/get-initials";
import { Href, useRouter } from "expo-router";
import { TouchableOpacity, View } from "react-native";

export function HeaderProfile() {
  const { user } = useAuth();
  const { colors } = useSettings();
  const router = useRouter();

  return (
    <View style={{ alignItems: "center", justifyContent: "center", gap: 8 }}>
      <View
        style={{
          width: 130,
          height: 130,
          borderRadius: 999,
          backgroundColor: colors.secondary,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <Text fontSize={"xl"} fontColor="secondary" fontWeight="headingLora">
          {getInitials(user.full_name)}
        </Text>
      </View>
      <View style={{ alignItems: "center", justifyContent: "center", gap: 24 }}>
        <View
          style={{ alignItems: "center", justifyContent: "center", gap: 4 }}
        >
          <Text fontWeight="headingLora">{user.full_name}</Text>
          <Text>{user.email_address}</Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => router.navigate("/settings/change-password" as Href)}
          style={{
            borderRadius: 8,
            backgroundColor: colors.selected,
            paddingVertical: 12,
            paddingHorizontal: 16,
          }}
        >
          <Text fontColor="secondary">change_password</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
