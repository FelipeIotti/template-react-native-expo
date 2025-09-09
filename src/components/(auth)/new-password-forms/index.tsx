import { Input } from "@/components/ui/forms/input";
import { sizes } from "@/shared/theme";
import { View } from "react-native";

export function NewPasswordForms() {
  return (
    <View style={{ gap: sizes[8] }}>
      <Input
        label="new_password"
        placeholder="type_new_password"
        name="password"
        type="password"
      />
      <Input
        label="confirm_new_password"
        placeholder="type_new_password_confirm"
        name="confirm_password"
        type="password"
      />
    </View>
  );
}
