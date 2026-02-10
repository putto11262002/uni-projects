import { z } from "zod";

export const CreateBaseSpecSchema = z.object({
  attributes: z.any(), // This can be any type, adjust it as per your requirements
  comment: z.string().optional(), // Made comment optional
  baseBrush: z.string()
});

export const CreateTubeBrushSpecSchema = z.intersection(CreateBaseSpecSchema.omit({ attributes: true }), z.object({
  attributes: z.object({
    brushLength: z.number(),
    materialSpread: z.number(),
    materialOverallDiameter: z.number(),
    materialColour: z.string(),
    materialDiameter: z.number(),
    materialType: z.string(),
    topTip: z.string(),
    bottomTip: z.string()
  })
}));

export const CreateMetalBrushSpecSchema = z.intersection(CreateBaseSpecSchema.omit({ attributes: true }), z.object({
  attributes: z.object({
    brushLength: z.number(),
    materialBackingWidth: z.number(),
    materialOverallHeight: z.number(),
    materialBristleTrim: z.number(),
    materialDiameter: z.number(),
    materialColour: z.string(),
    materialType: z.string(),
    materialHolder: z.string()
  })
}));

export const CreateRollerBrushSpecSchema = z.intersection(CreateBaseSpecSchema.omit({ comment: true }), z.object({
  a: z.number().optional(),
  b: z.number().optional(),
  c: z.number().optional(),
  d: z.number().optional(),
  e: z.number().optional(),
  quantity: z.number().optional(),
  sample: z.string().optional(),
  filamentDia: z.number().optional(),
  squareWidth: z.number().optional(),
  intDiameter: z.number().optional(),
  pinWidth: z.number().optional(),
  pinLength: z.number().optional(),
  pinGap: z.number().optional(),
  keyWidth: z.number().optional()
}));

export const CreateStripBrushSpecSchema = z.intersection(CreateBaseSpecSchema.omit({ attributes: true }), z.object({
  attributes: z.object({
    length: z.number(),
    width: z.number(),
    backingHeight: z.number(),
    materialHeight: z.number(),
    backingMaterial: z.string(),
    rowNumber: z.number(),
    materialType: z.string(),
    bristleMeasurementA: z.number(),
    bristleMeasurementB: z.number(),
    bristleMeasurementC: z.number(),
    materialColour: z.string(),
    overallHeight: z.number(),
    materialDiameter: z.number(),
    bristleTrimHeight: z.number()
  }),
}));

export const CreatePlasticBrushSpecSchema = z.intersection(CreateBaseSpecSchema.omit({ attributes: true }), z.object({
  attributes: z.object({
    a: z.number().optional(),
    b: z.number().optional(),
    c: z.number().optional(),
    d: z.number().optional(),
    e: z.number().optional(),
    driveShaft: z.string().optional(),
    sample: z.string().optional(),
    materialType: z.string().optional(),
    guage: z.number().optional(),
    trim: z.string().optional(),
    trimStyle: z.string().optional(),
    keywayWidth: z.number().optional()
  }),
}));
