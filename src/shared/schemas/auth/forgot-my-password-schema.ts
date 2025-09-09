import { z } from "zod";
import { emailSchema } from "../constants/email";

export const forgotMyPasswordSchema = z.object({
  email: emailSchema,
});

export type ForgotMyPasswordFormsProps = z.infer<typeof forgotMyPasswordSchema>;
