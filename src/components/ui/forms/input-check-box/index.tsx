import { useSettings } from "@/hooks/use-settings";
import { ReactNode, useState } from "react";
import { useController, useFormContext } from "react-hook-form";
import { TouchableOpacity, View } from "react-native";
import { Icon } from "../../icon";

interface InputCheckBoxProps {
  name: string;
  children: ReactNode;
}

export function InputCheckBox({ children, name }: InputCheckBoxProps) {
  const { colors } = useSettings();

  const { setValue, control } = useFormContext();
  const {
    fieldState: { invalid },
  } = useController({
    name,
    control,
  });

  const [checked, setChecked] = useState(false);

  function handleSelect() {
    setChecked(!checked);
    setValue(name, JSON.stringify(!checked));
  }

  return (
    <View>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          gap: 8,
        }}
      >
        <TouchableOpacity
          style={{
            width: 16,
            height: 16,
            padding: 1,
            alignItems: "center",
            justifyContent: "center",
            marginTop: 4,
            borderRadius: 4,
            backgroundColor: checked ? colors.secondary : "transparent",
            borderWidth: checked ? 1 : invalid ? 2 : 1,
            borderColor: checked
              ? colors.secondary
              : invalid
              ? colors.red
              : colors.primary,
          }}
          onPress={handleSelect}
          activeOpacity={0.6}
        >
          {checked && <Icon name="CheckFill" color="white" size={12} />}
        </TouchableOpacity>

        {children}
      </View>
    </View>
  );
}
