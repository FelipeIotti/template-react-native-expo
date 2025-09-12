import { useSettings } from "@/hooks/use-settings";
import { sizes } from "@/shared/theme";
import { fontFamilies, fontSizes } from "@/shared/theme/font";
import React, { useRef, useState } from "react";
import {
  NativeSyntheticEvent,
  TextInput,
  TextInputKeyPressEventData,
  View,
} from "react-native";

interface InputPinProps {
  size?: number;
  onChange?: (value: string) => void;
}

export function InputPin({ size = 6, onChange }: InputPinProps) {
  const inputsRef = useRef<(TextInput | null)[]>([]);
  const [values, setValues] = useState<string[]>(Array(size).fill(""));
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const { colors } = useSettings();

  const handleInput = (index: number, value: string) => {
    const numericValue = value.replace(/\D/g, "");
    if (!numericValue) return;

    const updatedValues = [...values];

    if (numericValue.length > 1) {
      numericValue.split("").forEach((char, i) => {
        if (index + i < size) {
          updatedValues[index + i] = char;
        }
      });
    } else {
      updatedValues[index] = numericValue;
    }

    setValues(updatedValues);
    onChange?.(updatedValues.join(""));

    const nextIndex = updatedValues.findIndex((val, i) => !val && i > index);
    if (nextIndex !== -1) {
      inputsRef.current[nextIndex]?.focus();
    }
  };

  const handleBackspace = (
    index: number,
    event: NativeSyntheticEvent<TextInputKeyPressEventData>
  ) => {
    if (event.nativeEvent.key === "Backspace") {
      const updatedValues = [...values];
      updatedValues[index] = "";
      setValues(updatedValues);
      onChange?.(updatedValues.join(""));

      if (index > 0) {
        inputsRef.current[index - 1]?.focus();
      }
    }
  };

  const handlePaste = (event: any, index: number) => {
    const pastedText = event.nativeEvent.text?.replace(/\D/g, "");
    if (!pastedText) return;

    const updatedValues = [...values];

    pastedText.split("").forEach((char: string, i: number) => {
      if (index + i < size) {
        updatedValues[index + i] = char;
      }
    });

    setValues(updatedValues);
    onChange?.(updatedValues.join(""));

    const nextIndex = updatedValues.findIndex((val, i) => !val && i > index);
    if (nextIndex !== -1) {
      inputsRef.current[nextIndex]?.focus();
    }
  };

  return (
    <View
      style={{
        flexDirection: "row",
        gap: 8,
        justifyContent: "center",
      }}
    >
      {Array.from({ length: size }).map((_, index) => (
        <TextInput
          key={index}
          ref={(el) => {
            inputsRef.current[index] = el;
          }}
          value={values[index]}
          style={{
            width: 48,
            height: 60,
            borderWidth: 1,
            borderRadius: sizes[2],
            textAlign: "center",
            borderColor:
              focusedIndex === index ? colors.secondary : colors.border,
            fontFamily: fontFamilies.bodyLora,
            fontSize: fontSizes.lg,
            color: colors.text,
          }}
          selectionColor={colors.secondary}
          onFocus={() => setFocusedIndex(index)}
          onBlur={() => setFocusedIndex(null)}
          keyboardType="numeric"
          maxLength={size}
          textAlign="center"
          onChangeText={(text) => handleInput(index, text)}
          onKeyPress={(event) => handleBackspace(index, event)}
          onSelectionChange={(event) => handlePaste(event, index)}
        />
      ))}
    </View>
  );
}
