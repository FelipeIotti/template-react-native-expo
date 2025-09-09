import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { br, en, es } from "./src/shared/translations";

export const languageOptionsResources = {
  en: {
    translation: en,
  },
  br: {
    translation: br,
  },
  es: {
    translation: es,
  },
} as const;

i18n.use(initReactI18next).init({
  resources: languageOptionsResources,
  fallbackLng: "br",
  lng: "br",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
