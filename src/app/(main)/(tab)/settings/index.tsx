import { FooterProfile } from "@/components/(main)/(tab)/settings/footer-profile";
import { HeaderProfile } from "@/components/(main)/(tab)/settings/header-profile";
import { OptionsSelect } from "@/components/(main)/(tab)/settings/options-select";
import { ScreenWrapper } from "@/components/screen-wrapper";
import { View } from "react-native";

export default function Page() {
  return (
    <ScreenWrapper scrollView>
      <View style={{ gap: 16 }}>
        <HeaderProfile />
        <OptionsSelect />
        <FooterProfile />
      </View>
    </ScreenWrapper>
  );
}
