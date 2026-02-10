import { z } from "zod";
import { CreateBaseSpecSchema } from "./specification";

export const CreateOrderSchema = z.object({
    specification: CreateBaseSpecSchema,
    purpose: z.string().optional(),
    quantity: z.number().optional()
  })
