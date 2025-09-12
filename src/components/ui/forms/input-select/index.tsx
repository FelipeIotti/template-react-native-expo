import { OptionsDTO } from "@/dtos/options-DTO";
import { useSettings } from "@/hooks/use-settings";
import { sizes } from "@/shared/theme";
import { useState } from "react";
import { useController, useFormContext } from "react-hook-form";
import { ScrollView, TouchableOpacity, View } from "react-native";
import { Icon } from "../../icon";
import { Text } from "../../text";
import { SelectItem } from "./select-item";
import { SelectModal } from "./select-modal";

interface InputSelectProps {
  label: string;
  name: string;
  placeholder?: string;
  options: readonly OptionsDTO[];
  defaultValue?: OptionsDTO;
  onChange?: (value: OptionsDTO) => void;
}

export function InputSelect({
  label,
  placeholder,
  name,
  options,
  defaultValue,
  onChange,
}: InputSelectProps) {
  const { colors } = useSettings();
  const { setValue, control } = useFormContext();
  const {
    field,
    fieldState: { invalid, error },
  } = useController({
    name,
    control,
    defaultValue,
  });

  const [show, setShow] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  function handleSelect(value: OptionsDTO) {
    setValue(name, value);
    onChange && onChange(value);
    setShow(false);
    setIsFocused(false);
  }

  return (
    <View
      style={{
        gap: 4,
      }}
    >
      <Text fontSize="sm" fontColor="secondary" fontWeight="headingLora">
        {label}
      </Text>
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => {
          setIsFocused(true);
          setShow(true);
        }}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          borderWidth: 1,
          borderRadius: sizes[2],
          borderColor: invalid
            ? colors.red
            : isFocused
            ? colors.secondary
            : colors.border,

          padding: sizes[4],
          backgroundColor: "transparent",
        }}
      >
        <Text
          fontColor={field.value?.label ? "text" : "placeholder"}
          truncate
          style={{ maxWidth: "90%" }}
        >
          {field.value?.label ?? defaultValue?.label ?? placeholder}
        </Text>

        <Icon name="ArrowDown" color="gray3" size={14} />
      </TouchableOpacity>
      {error?.message && (
        <View
          style={{
            position: "absolute",
            marginTop: sizes[18],
          }}
        >
          <Text fontSize="xs" fontColor="red">
            {error.message}
          </Text>
        </View>
      )}
      <SelectModal
        show={show}
        setShow={(value) => {
          setShow(value);
          setIsFocused(value);
        }}
      >
        <ScrollView
          contentContainerStyle={{
            gap: sizes[1],
          }}
        >
          {options.map((option) => (
            <SelectItem
              key={option.value}
              selected={
                (field.value?.value || defaultValue?.value) === option.value
              }
              onSelect={() => handleSelect(option)}
              item={option}
            />
          ))}
        </ScrollView>
      </SelectModal>
    </View>
  );
}
