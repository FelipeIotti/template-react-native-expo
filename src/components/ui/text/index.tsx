import { useSettings } from "@/hooks/use-settings";
import { fontFamilies, fontSizes } from "@/shared/theme/font";
import { Colors } from "@/shared/theme/types/colors-types";
import { FontType } from "@/shared/theme/types/font-types";
import { Sizes } from "@/shared/theme/types/sizes-types";
import { Trans, useTranslation } from "react-i18next";
import {
  Text as TextReact,
  TextProps as TextReactProps,
  TextStyle,
} from "react-native";

interface TextProps extends TextReactProps {
  children?: string | number | null;
  fontWeight?: FontType;
  fontSize?: Sizes;
  fontColor?: Colors;
  upperCase?: boolean;
  translationParams?: Record<string, string | number>;
  textCenter?: boolean;
  noTranslate?: boolean;
  truncate?: boolean;
}

export function Text({
  children,
  fontWeight = "bodyLora",
  fontSize = "md",
  fontColor = "text",
  upperCase = false,
  textCenter = false,
  translationParams = {},
  noTranslate = false,
  truncate = false,
  style,
  ...rest
}: TextProps) {
  const { t } = useTranslation();
  const { colors } = useSettings();

  const customStyle: TextStyle = {
    fontFamily: fontFamilies[fontWeight],
    fontSize: fontSizes[fontSize],
    color: colors[fontColor],
    ...(textCenter && { textAlign: "center" }),
  };

  const content =
    children === null || children === undefined ? (
      ""
    ) : noTranslate ? (
      String(children)
    ) : upperCase ? (
      t(String(children)).toUpperCase()
    ) : (
      <Trans
        i18nKey={String(children)}
        values={translationParams}
        components={{
          strong: (
            <TextReact
              style={[
                style,
                {
                  ...customStyle,
                  fontFamily: fontFamilies.headingLora,
                },
              ]}
            />
          ),
        }}
      />
    );

  return (
    <TextReact
      style={[style, customStyle]}
      numberOfLines={truncate ? 1 : undefined}
      ellipsizeMode={truncate ? "tail" : undefined}
      {...rest}
    >
      {content}
    </TextReact>
  );
}
