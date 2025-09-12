import { z } from "zod";
import { passwordConfirmationSchema } from "../constants/password-confirmation.schema";
import { passwordSchema } from "../constants/password.schema";

export const resetMyPasswordSchema = z
  .object({
    password: passwordSchema,
    password_confirmation: passwordConfirmationSchema,
  })
  .refine((data) => data.password === data.password_confirmation, {
    path: ["password_confirmation"],
    message: "passwords_do_not_match",
  });

export type ResetMyPasswordFormsProps = z.infer<typeof resetMyPasswordSchema>;
