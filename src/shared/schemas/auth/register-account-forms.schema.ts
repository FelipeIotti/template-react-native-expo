import { z } from "zod";
import { emailSchema } from "../constants/email.schema";
import { nameSchema } from "../constants/name.schema";
import { passwordConfirmationSchema } from "../constants/password-confirmation.schema";
import { passwordSchema } from "../constants/password.schema";

export const registerAccountFormsSchema = z
  .object({
    name: nameSchema,
    email: emailSchema,
    password: passwordSchema,
    password_confirmation: passwordConfirmationSchema,
  })
  .refine((data) => data.password === data.password_confirmation, {
    path: ["password_confirmation"],
    message: "passwords_do_not_match",
  });

export type RegisterAccountFormsProps = z.infer<
  typeof registerAccountFormsSchema
>;
