import { sizes } from "@/shared/theme";
import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import { View } from "react-native";
import { PasswordStrengthItem } from "./password-strength-item";

export function PasswordStrength() {
  const { watch } = useFormContext();

  const [strengthRequirements, setStrengthRequirements] = useState({
    too_short_password: true,
    password_upper_case: true,
    password_special_characters: true,
    password_must_contain_numbers: true,
  });

  function calculateStrength() {
    let strength = 0;
    const password = watch("password") ?? "";

    const lengthStrength = password?.length >= 12 ? password?.length / 20 : 0;
    const hasUppercase = /[A-Z]/.test(password) ? 1 : 0;
    const hasNumber = /\d/.test(password) ? 1 : 0;
    const hasSpecialChar = /[^A-Za-z0-9]/.test(password) ? 1 : 0;

    setStrengthRequirements({
      too_short_password: password.length >= 8,
      password_upper_case: hasUppercase === 1,
      password_special_characters: hasSpecialChar === 1,
      password_must_contain_numbers: hasNumber === 1,
    });

    strength =
      ((lengthStrength + hasUppercase + hasNumber + hasSpecialChar) * 100) / 4;

    return Math.min(strength, 100);
  }

  useEffect(() => {
    calculateStrength();
  }, [watch("password")]);

  return (
    <View style={{ gap: sizes[2] }}>
      <PasswordStrengthItem
        text="password_must_contain_8"
        colorState={strengthRequirements.too_short_password}
      />
      <PasswordStrengthItem
        text="password_must_contain_numbers"
        colorState={strengthRequirements.password_must_contain_numbers}
      />
      <PasswordStrengthItem
        text="password_must_contain_special_characters"
        colorState={strengthRequirements.password_special_characters}
      />
      <PasswordStrengthItem
        text="password_must_contain_upper_case"
        colorState={strengthRequirements.password_upper_case}
      />
    </View>
  );
}
