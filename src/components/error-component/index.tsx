import { useSettings } from "@/hooks/use-settings";
import { sizes } from "@/shared/theme";
import { ErrorBoundaryProps, useRouter } from "expo-router";
import { View } from "react-native";
import { Button } from "../ui/button";
import { Text } from "../ui/text";

export function ErrorComponent({ error, retry }: ErrorBoundaryProps) {
  const router = useRouter();
  const { colors } = useSettings();

  console.log("UX Error ====>", error);

  return (
    <View
      style={{
        flex: 1,
        gap: sizes[8],
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.background,
      }}
    >
      <Text fontSize="lg" fontWeight="headingLora" fontColor="secondary">
        error_title
      </Text>
      <Text style={{ textAlign: "center" }}>error_description</Text>

      <View style={{ flexDirection: "row", gap: sizes[2] }}>
        <Button
          borderRadius={8}
          text="back_home"
          onPress={() => router.replace("/home")}
          type="secondary"
        />
        <Button borderRadius={8} text="try_again" onPress={retry} />
      </View>
    </View>
  );
}
