import AsyncStorage from "@react-native-async-storage/async-storage";

import { LocaleDTO } from "@/dtos/locale-DTO";
import { LANGUAGE_STORAGE } from "../storage-enums";

export async function storageLocaleSave(language: string) {
  await AsyncStorage.setItem(LANGUAGE_STORAGE, language);
}

export async function storageLocaleGet(): Promise<LocaleDTO> {
  const language = await AsyncStorage.getItem(LANGUAGE_STORAGE);

  return (language as LocaleDTO) || "br";
}

export async function storageLocaleRemove() {
  await AsyncStorage.removeItem(LANGUAGE_STORAGE);
}
