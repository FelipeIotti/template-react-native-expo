import * as SecureStore from "expo-secure-store";
import { AUTH_TOKEN_STORAGE } from "../storage-enums";

export async function storageAuthTokenSave(token: string) {
  await SecureStore.setItemAsync(AUTH_TOKEN_STORAGE, token);
}

export async function storageAuthTokenGet() {
  const token = await SecureStore.getItemAsync(AUTH_TOKEN_STORAGE);

  return token;
}

export async function storageAuthTokenRemove() {
  await SecureStore.deleteItemAsync(AUTH_TOKEN_STORAGE);
}
