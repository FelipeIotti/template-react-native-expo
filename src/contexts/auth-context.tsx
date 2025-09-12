import { api } from "@/controllers/api";
import { AuthenticateController } from "@/controllers/authenticate.controller";
import { UserDTO } from "@/dtos/user/user-DTO";
import {
  storageUserGet,
  storageUserSave,
} from "@/shared/storage/async-storage/storage-user";
import {
  storageAuthTokenGet,
  storageAuthTokenSave,
} from "@/shared/storage/secure-storage/storage-auth-token";
import { clearFileSystemCache } from "@/shared/utils/clear-cache";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { ReactNode, createContext, useEffect, useState } from "react";

export type AuthContextDataProps = {
  user: UserDTO;
  signOut: (status?: number) => Promise<void>;
  updateUser: (userData: UserDTO, token?: string) => Promise<void>;
  isLoading: boolean;
};

type AuthContextProviderProps = {
  children: ReactNode;
};

export const AuthContext = createContext<AuthContextDataProps>(
  {} as AuthContextDataProps
);

export function AuthContextProvider({ children }: AuthContextProviderProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<UserDTO>({} as UserDTO);

  async function updateUser(userData: UserDTO, token?: string) {
    try {
      if (token) {
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        await storageUserSave(userData);

        await storageAuthTokenSave(token);

        setUser(userData);
      } else {
        await storageUserSave(userData);

        setUser(userData);
      }
    } catch (error) {
      throw error;
    }
  }

  async function signOut(status?: number) {
    if (!user.user_id) return;
    setIsLoading(true);

    try {
      if (user.user_id && status !== 401) {
        await AuthenticateController.logout();
      }

      await AsyncStorage.clear();
      await clearFileSystemCache();
      api.defaults.headers.common["Authorization"] = null;
      setUser({} as UserDTO);

      router.replace("/");
    } finally {
      setIsLoading(false);
    }
  }

  async function loadUserData() {
    try {
      const userLogged = await storageUserGet();
      const token = await storageAuthTokenGet();

      if (token && userLogged) {
        await updateUser(userLogged, token);
      }
    } catch (error) {
      await signOut();
      throw error;
    }
  }

  useEffect(() => {
    loadUserData();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        signOut,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
