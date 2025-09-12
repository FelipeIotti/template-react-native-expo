import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useSettings } from "@/hooks/use-settings";
import { sizes } from "@/shared/theme";
import { useNavigation, useRouter } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";

export const unstable_settings = {
  headerShown: false,
};

export default function Page() {
  const { colors } = useSettings();
  const router = useRouter();

  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  return (
    <View
      style={{
        flex: 1,
        gap: sizes[8],
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.background,
        paddingInline: sizes[8],
      }}
    >
      <Text fontSize="lg" fontWeight="headingCinzel" fontColor="secondary">
        not_found_title
      </Text>
      <Text style={{ textAlign: "center" }}>not_found_description</Text>

      <View style={{ flexDirection: "row", gap: sizes[2] }}>
        <Button text="back" onPress={() => router.back()} type="secondary" />
      </View>
    </View>
  );
}
