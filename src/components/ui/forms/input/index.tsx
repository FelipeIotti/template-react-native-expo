import { useSettings } from "@/hooks/use-settings";
import { sizes } from "@/shared/theme";
import { fontFamilies, fontSizes } from "@/shared/theme/font";
import { useState } from "react";
import { useController, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { Icon } from "../../icon";
import { Text } from "../../text";

interface InputProps extends TextInputProps {
  label: string;
  type?: "text" | "password";
  name: string;
  mask?: string;
}

export function Input({
  label,
  type = "text",
  name,
  keyboardType,
  mask,
  placeholder,
  style,
  ...rest
}: InputProps) {
  const { t } = useTranslation();
  const { colors } = useSettings();
  const { setValue, control } = useFormContext();
  const {
    field,
    fieldState: { invalid, error },
  } = useController({
    name,
    control,
  });

  const [show, setShow] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const customStyle: ViewStyle = {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    borderWidth: 1,
    borderRadius: sizes[2],
    borderColor: invalid
      ? colors.red
      : isFocused
      ? colors.secondary
      : colors.border,
    paddingHorizontal: sizes[4],
    backgroundColor: colors.sacredDark,
  };

  return (
    <View
      style={{
        gap: sizes[1],
        width: "100%",
      }}
    >
      <Text
        fontSize="sm"
        fontColor="foreground"
        fontWeight="headingJosefinSans"
      >
        {label}
      </Text>
      <View style={[customStyle, style as ViewStyle]}>
        <TextInput
          style={{
            flex: 1,
            fontFamily: fontFamilies.bodyJosefinSans,
            fontSize: fontSizes.md,
            color: colors.white,
            paddingVertical: sizes[4],
          }}
          placeholderTextColor={colors.placeholder}
          placeholder={t(placeholder || "")}
          secureTextEntry={type === "password" && !show}
          selectionColor={colors.secondary}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChangeText={(text) => {
            if (keyboardType === "numeric") {
              const raw = text.replace(/\D/g, "");

              const numericValue = Number(raw);

              setValue(name, numericValue);
              field.onChange(numericValue);
            } else setValue(name, text);
          }}
          value={
            keyboardType === "numeric" && field.value
              ? new Intl.NumberFormat("pt-BR").format(Number(field.value))
              : field.value
          }
          autoCapitalize={
            keyboardType === "email-address" ? "none" : "sentences"
          }
          keyboardType={keyboardType}
          {...rest}
        />
        {type === "password" && (
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => {
              setShow(!show);
            }}
          >
            <Icon
              name={show ? "EyeOffLine" : "EyeLine"}
              size={sizes[5]}
              color="placeholder"
            />
          </TouchableOpacity>
        )}
      </View>
      {error?.message && (
        <View
          style={{
            alignSelf: "flex-start",
            marginBottom: -sizes[4],
          }}
        >
          <Text fontSize="xs" fontColor="red">
            {error.message}
          </Text>
        </View>
      )}
    </View>
  );
}
