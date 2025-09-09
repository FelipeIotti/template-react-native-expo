import * as Icons from "@/components/ui/icon/assets";
import { useSettings } from "@/hooks/use-settings";
import { Colors } from "@/shared/theme/types/colors-types";
import type { ComponentType } from "react";
import { SvgProps } from "react-native-svg";

export type IconNameType = keyof typeof Icons;

interface IconProps extends SvgProps {
  name: IconNameType;
  size?: number;
  color?: Colors | string;
}

export function Icon({ name, size = 22, color = "gray2", ...rest }: IconProps) {
  const { colors } = useSettings();

  const IconsMap = Icons as Record<
    IconNameType,
    ComponentType<SvgProps> | undefined
  >;
  const SelectedIcon = IconsMap[name];

  if (!SelectedIcon) {
    return null;
  }

  const fillColors = color in colors ? colors[color as Colors] : color;

  const isStrokeIcon = [""].includes(name);

  return (
    <SelectedIcon
      fill={isStrokeIcon ? "none" : fillColors}
      stroke={isStrokeIcon ? fillColors : "none"}
      height={size}
      width={size}
      {...rest}
    />
  );
}
