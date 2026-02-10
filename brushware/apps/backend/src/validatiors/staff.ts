import { z } from "zod";

export const CreateStaffValidator = z.object({
    firstName: z.string().nonempty("First name is required"),
    lastName: z.string().nonempty("Last name is required"),
    email: z.string().email().nonempty("Email is required"),
    password: z.string().nonempty("Password is required"),
    type: z.enum(["admin", "staff"])
  });