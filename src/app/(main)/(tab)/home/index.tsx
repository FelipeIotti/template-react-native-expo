import { ScreenWrapper } from "@/components/screen-wrapper";
import { Text } from "@/components/ui/text";
import { View } from "react-native";

export default function Page() {
  return (
    <ScreenWrapper>
      <View style={{ gap: 16 }}>
        <Text>Home</Text>
      </View>
    </ScreenWrapper>
  );
}
