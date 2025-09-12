import { z } from "zod";
import { emailSchema } from "../constants/email.schema";

export const signInSchema = z.object({
  email: emailSchema,
  password: z
    .string({ message: "fill_this_field" })
    .min(6, { message: "password_min_length" })
    .max(50, { message: "max_fifty_reached" }),
});

export type SignInFormsProps = z.infer<typeof signInSchema>;
