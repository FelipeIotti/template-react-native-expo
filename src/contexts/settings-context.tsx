import { LocaleDTO } from "@/dtos/locale-DTO";
import { ThemeDTO } from "@/dtos/theme-DTO";
import {
  storageLocaleGet,
  storageLocaleSave,
} from "@/shared/storage/async-storage/storage-locale";
import {
  storageThemeGet,
  storageThemeSave,
} from "@/shared/storage/async-storage/storage-theme";
import { themeColors } from "@/shared/theme/colors";
import i18next from "i18next";
import moment from "moment";
import "moment/locale/en-gb";
import "moment/locale/es";
import "moment/locale/pt-br";
import "moment/min/locales";
import { createContext, ReactNode, useEffect, useState } from "react";

export const momentLocales = {
  br: "pt-br",
  en: "en-gb",
  es: "es",
};

export type SettingsContextDataProps = {
  theme: ThemeDTO;
  changeTheme: (value: ThemeDTO) => Promise<void>;
  colors: typeof themeColors.light;
  locale: LocaleDTO;
  changeLocale: (value: LocaleDTO) => Promise<void>;
};

type SettingsContextProviderProps = {
  children: ReactNode;
};

export const SettingsContext = createContext<SettingsContextDataProps>(
  {} as SettingsContextDataProps
);

export function SettingsContextProvider({
  children,
}: SettingsContextProviderProps) {
  const [theme, setTheme] = useState<ThemeDTO>("light");
  const [colors, setColors] = useState(themeColors[theme]);
  const [locale, setLocale] = useState<LocaleDTO>("br");

  async function changeTheme(value: ThemeDTO) {
    await storageThemeSave(value);
    setColors(themeColors[value]);
    setTheme(value);
  }

  async function getTheme() {
    const storageTheme = await storageThemeGet();

    if (storageTheme) {
      setTheme(storageTheme);
      setColors(themeColors[storageTheme]);
    } else {
      setTheme("light");
      setColors(themeColors["light"]);
    }
  }

  async function changeLocale(value: LocaleDTO) {
    moment.locale(momentLocales[value]);

    await i18next.changeLanguage(value, (err) => {
      if (err) return console.log("error translating: ", err);

      setLocale(value);
    });
    await storageLocaleSave(value);
  }

  async function getLocale() {
    const storageLocale = await storageLocaleGet();

    moment.locale(momentLocales[storageLocale]);
    await i18next.changeLanguage(storageLocale, (err) => {
      if (err) return console.log("error translating: ", err);

      setLocale(storageLocale);
    });
  }

  useEffect(() => {
    getTheme();
    getLocale();
  }, []);

  return (
    <SettingsContext.Provider
      value={{
        theme,
        changeTheme,
        colors,
        locale,
        changeLocale,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}
