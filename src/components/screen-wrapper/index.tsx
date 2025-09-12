import { useSettings } from "@/hooks/use-settings";
import { sizes } from "@/shared/theme";
import { useNavigation } from "expo-router";
import {
  Keyboard,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  View,
  ViewProps,
  ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Loading } from "../ui/loading";

interface ScreenWrapperProps extends ViewProps {
  loading?: boolean;
  scrollView?: boolean;
  noPaddingBottom?: boolean;
  touchableWithoutFeedbackDisabled?: boolean;
}

export function ScreenWrapper({
  children,
  loading,
  scrollView = false,
  style,
  noPaddingBottom = false,
  touchableWithoutFeedbackDisabled = false,
  ...rest
}: ScreenWrapperProps) {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { colors } = useSettings();

  const headerVisible =
    //@ts-ignore
    navigation.getParent()?.getCurrentOptions?.().headerShown ?? true;

  const paddingBottom =
    insets.bottom + (Platform.OS === "android" ? sizes[4] : 0);
  const paddingLeft = sizes[6] + insets.left;
  const paddingRight = sizes[6] + insets.right;
  const paddingTop = headerVisible ? 0 : insets.top;

  const customStyle: ViewStyle = {
    flex: 1,
    flexDirection: "column",
    backgroundColor: colors.background,
    paddingTop,
    paddingLeft,
    paddingRight,
    paddingBottom: noPaddingBottom ? 0 : paddingBottom,
  };

  return loading ? (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
      }}
    >
      <Loading size="large" />
    </View>
  ) : (
    <TouchableWithoutFeedback
      onPress={Keyboard.dismiss}
      accessible={false}
      disabled={touchableWithoutFeedbackDisabled}
    >
      {scrollView ? (
        <ScrollView
          style={{ backgroundColor: colors.background }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[style, customStyle]}
          {...rest}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[style, customStyle]} {...rest}>
          {children}
        </View>
      )}
    </TouchableWithoutFeedback>
  );
}
