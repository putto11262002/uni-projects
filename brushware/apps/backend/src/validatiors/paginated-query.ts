import {z} from "zod";

export const PaginatedQuerySchema = z.object({
    page: z
      .string()
      .optional()
      .transform((arg) => {
        if (!arg) return 1;
        const parsed = parseInt(arg);
        if (isNaN(parsed)) {
         return 1
        }
        return parsed;
      }),
    pageSize: z
      .string()
      .optional()
      .transform((arg) => {
        if (!arg) return 20;
        const parsed = parseInt(arg);
        if (isNaN(parsed)) {
          return 20
        }
        return parsed;
      }),
  });