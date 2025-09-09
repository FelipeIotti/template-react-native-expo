import { ThemeDTO } from "@/dtos/theme-DTO";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { THEME_STORAGE } from "../storage-enums";

export async function storageThemeSave(theme: ThemeDTO) {
  await AsyncStorage.setItem(THEME_STORAGE, theme ?? "light");
}
export async function storageThemeGet(): Promise<ThemeDTO | undefined> {
  const theme = await AsyncStorage.getItem(THEME_STORAGE);

  if (theme === "light" || theme === "dark") {
    return theme;
  }

  return undefined;
}

export async function storageThemeRemove() {
  await AsyncStorage.removeItem(THEME_STORAGE);
}
