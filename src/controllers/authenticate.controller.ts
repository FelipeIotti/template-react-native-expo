import { LoginResponseDTO } from "@/dtos/authenticate/login-response-DTO";
import { api } from "./api";

export const AuthenticateController = {
  login: async (body: {
    email: string;
    password: string;
    expoToken?: string;
  }): Promise<LoginResponseDTO> => {
    const { data } = await api.post(
      `api/login`,
      { email: body.email, password: body.password },
      {
        headers: {
          "X-Expo-Token": body.expoToken,
          "X-Device-Type": "mobile",
        },
      }
    );
    return data;
  },

  resetPassword: async (body: {
    reset_code: string;
    password: string;
    password_confirmation: string;
  }): Promise<void> => {
    await api.patch(`api/password/reset`, body);
  },

  forgotPassword: async (email: string): Promise<void> => {
    await api.post(`api/password/forgot`, { email });
  },

  logout: async (): Promise<void> => {
    await api.post(`api/logout`);
  },
};
