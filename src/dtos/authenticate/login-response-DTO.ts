import { UserDTO } from "../user/user-DTO";

export interface LoginResponseDTO {
  token: string;
  user: UserDTO;
}
