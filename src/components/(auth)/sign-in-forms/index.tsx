import { Input } from "@/components/ui/forms/input";
import { sizes } from "@/shared/theme";
import { View } from "react-native";

export function SignInForms() {
  return (
    <View style={{ gap: sizes[4] }}>
      <Input
        name="email"
        label="email"
        placeholder="type_email"
        keyboardType="email-address"
      />
      <Input
        label="password"
        placeholder="type_password"
        name="password"
        type="password"
      />
    </View>
  );
}
