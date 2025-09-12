import { UserDTO } from "../user/user-DTO";

export interface LoginResponseDTO {
  data: {
    token: string;
    user: UserDTO;
  };
}
