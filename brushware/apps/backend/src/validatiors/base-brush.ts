import { z } from "zod";

export const BaseBrushSlugValidator = z.string()
export const BaseBrushValidator = z.object({
    slug: BaseBrushSlugValidator,
    name: z.string().optional()
})