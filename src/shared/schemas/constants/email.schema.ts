import { z } from "zod";

export const emailSchema = z
  .email({ message: "email_invalid" })
  .max(50, { message: "max_fifty_reached" });
