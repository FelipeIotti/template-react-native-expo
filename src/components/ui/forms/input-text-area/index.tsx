import { useSettings } from "@/hooks/use-settings";
import { sizes } from "@/shared/theme";
import { fontFamilies, fontSizes } from "@/shared/theme/font";
import { useState } from "react";
import { useController, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { TextInput, TextInputProps, View } from "react-native";
import { Text } from "../../text";
import { Label } from "../label";

interface InputProps extends TextInputProps {
  label: string;
  name: string;
  maxLength?: number;
}

export function InputTextArea({
  label,
  name,
  maxLength = 500,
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

  const [isFocused, setIsFocused] = useState(false);
  const isMaxReached = (field.value?.length ?? 0) >= maxLength;

  return (
    <View style={{ gap: sizes[1] }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Label label={label} />
        <Text fontSize="xs" fontColor={isMaxReached ? "red" : "primary"}>{`${
          field.value?.length ?? 0
        }/${maxLength}`}</Text>
      </View>
      <View
        style={{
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
        }}
      >
        <TextInput
          style={{
            flex: 1,
            fontFamily: fontFamilies.bodyLora,
            fontSize: fontSizes.md,
            color: colors.text,
            height: 140,
            paddingVertical: sizes[4],
          }}
          multiline
          textAlignVertical="top"
          placeholder={t(rest.placeholder || "")}
          placeholderTextColor={colors.placeholder}
          selectionColor={colors.secondary}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          value={field.value}
          onChangeText={(text) => {
            if (text.length <= maxLength || text.length < field.value?.length) {
              setValue(name, text);
            }
          }}
          {...rest}
        />
      </View>
      {error?.message && (
        <View
          style={{
            alignSelf: "flex-end",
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
