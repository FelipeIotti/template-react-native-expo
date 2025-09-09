import { InputSelect } from "@/components/ui/forms/input-select";
import { LocaleDTO } from "@/dtos/locale-DTO";
import { OptionsDTO } from "@/dtos/options-DTO";
import { ThemeDTO } from "@/dtos/theme-DTO";
import { useSettings } from "@/hooks/use-settings";
import { themeColors } from "@/shared/theme/colors";
import { formatObjectToOptions } from "@/shared/utils/format-object-to-options";
import { FormProvider, useForm } from "react-hook-form";
import { View } from "react-native";
import { languageOptionsResources } from "../../../../../i18n.config";

export function OptionsSelect() {
  const { locale, changeLocale } = useSettings();
  const { theme, changeTheme } = useSettings();
  const methods = useForm();

  return (
    <FormProvider {...methods}>
      <View style={{ gap: 12 }}>
        <InputSelect
          name="theme"
          label="theme"
          options={formatObjectToOptions(themeColors)}
          defaultValue={{ label: theme, value: theme }}
          onChange={async (e: OptionsDTO) =>
            await changeTheme(e.value as ThemeDTO)
          }
        />
        <InputSelect
          name="language"
          label="language"
          options={formatObjectToOptions(languageOptionsResources)}
          defaultValue={{ label: locale, value: locale }}
          onChange={async (e: OptionsDTO) =>
            await changeLocale(e.value as LocaleDTO)
          }
        />
      </View>
    </FormProvider>
  );
}
