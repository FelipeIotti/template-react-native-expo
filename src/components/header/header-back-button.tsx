import { TouchableOpacity } from "react-native";

import { sizes } from "@/shared/theme";
import { useRouter } from "expo-router";
import { Icon } from "../ui/icon";

interface HeaderBackButtonProps {
  hasBackButton?: boolean;
  canGoBack?: boolean;
}

export function HeaderBackButton({
  hasBackButton = true,
  canGoBack = true,
}: HeaderBackButtonProps) {
  const router = useRouter();

  return (
    hasBackButton && (
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => {
          canGoBack ? router.back() : router.replace("/home");
        }}
        style={{
          paddingBlock: sizes[4],
          paddingRight: sizes[6],
        }}
      >
        <Icon name="ArrowLeft" color="foreground" size={16} />
      </TouchableOpacity>
    )
  );
}
