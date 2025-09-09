import { z } from "zod";

export const resetMyPasswordSchema = z
  .object({
    password: z
      .string({ message: "fill_this_field" })
      .min(6, { message: "password_min_length" })
      .max(50, { message: "max_fifty_reached" })
      .regex(/[A-Z]/, { message: "password_uppercase_required" })
      .regex(/[0-9]/, { message: "password_number_required" })
      .regex(/[\W_]/, { message: "password_special_character_required" }),
    confirm_password: z
      .string({ message: "fill_this_field" })
      .max(50, { message: "max_fifty_reached" }),
  })
  .refine((data) => data.password === data.confirm_password, {
    path: ["confirm_password"],
    message: "passwords_do_not_match",
  });

export type ResetMyPasswordFormsProps = z.infer<typeof resetMyPasswordSchema>;
