import { z } from "zod";

export const passwordConfirmationSchema = z
  .string({ message: "fill_this_field" })
  .max(50, { message: "max_fifty_reached" });
