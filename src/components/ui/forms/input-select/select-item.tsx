import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { OptionsDTO } from "@/dtos/options-DTO";
import { useSettings } from "@/hooks/use-settings";
import { sizes } from "@/shared/theme";
import { TouchableOpacity, View } from "react-native";

interface SelectItemProps {
  selected: boolean;
  item: OptionsDTO;
  onSelect: () => void;
}

export function SelectItem({ selected, item, onSelect }: SelectItemProps) {
  const { colors } = useSettings();
  return (
    <TouchableOpacity
      key={item.value}
      style={{
        flexDirection: "row",
        padding: sizes[2],
        alignItems: "center",

        justifyContent: "space-between",
        ...(selected && {
          height: "auto",
          width: "auto",
          backgroundColor: colors.selected,
          borderRadius: sizes[2],
        }),
      }}
      activeOpacity={0.6}
      onPress={onSelect}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: sizes[2],
          maxWidth: "90%",
        }}
      >
        <Text fontWeight={selected ? "headingLora" : "bodyLora"}>
          {item.label}
        </Text>
      </View>
      {selected && <Icon name="CheckFill" color="secondary" size={sizes[4]} />}
    </TouchableOpacity>
  );
}
