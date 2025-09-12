import { z } from "zod";
import { emailSchema } from "../constants/email.schema";

export const forgotMyPasswordSchema = z.object({
  email: emailSchema,
});

export type ForgotMyPasswordFormsProps = z.infer<typeof forgotMyPasswordSchema>;
