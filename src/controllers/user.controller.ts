import { LoginResponseDTO } from "@/dtos/authenticate/login-response-DTO";
import { api } from "./api";

export const UserController = {
  create: async (body: {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
  }): Promise<LoginResponseDTO> => {
    const { data } = await api.post(`api/v1/users`, body);

    return data;
  },
};
