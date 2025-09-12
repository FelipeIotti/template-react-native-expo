import { LoginResponseDTO } from "@/dtos/authenticate/login-response-DTO";
import { api } from "./api";

export const AuthenticateController = {
  login: async (body: {
    email: string;
    password: string;
    expoToken?: string;
  }): Promise<LoginResponseDTO> => {
    const { data } = await api.post(`api/v1/auth`, {
      email: body.email,
      password: body.password,
    });
    return data;
  },

  resetPassword: async (body: {
    token: string;
    password: string;
    password_confirmation: string;
  }): Promise<void> => {
    await api.post(`api/v1/auth/reset-password`, body);
  },

  verifyResetToken: async (body: {
    token: string;
    email: string;
  }): Promise<void> => {
    await api.post(`api/v1/auth/verify-reset-token/${body.token}`, {
      email: body.email,
    });
  },

  verifyEmailConfirmation: async (body: { token: string }): Promise<void> => {
    await api.post(`api/v1/auth/verify-mail-confirmation-token/${body.token}`);
  },

  resendEmailConfirmation: async (body: { email: string }): Promise<void> => {
    await api.post(`api/v1/auth/resend-mail-confirmation`, body);
  },

  sendResetPassword: async (body: { email: string }): Promise<void> => {
    await api.post(`api/v1/auth/send-reset-password`, body);
  },

  logout: async (): Promise<void> => {
    await api.post(`api/v1/auth/logout`);
  },
};
