import mongoose from "mongoose";


const baseBrush = {
  stripBrush: "strip-brush",
  tubeBrush: "tube-brush",
  metalBackedStripBrush: "metal-backed-strip-brush",
  rollerBrush: "roller-brush",
  plasticCoreRollerBrush: "plastic-core-roller-brush"
} as const

export interface ISpecification {
  _id: mongoose.Types.ObjectId;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  attributes: { [key: string]: any };

  baseBrush: string;

  comment?: string;

  createdAt: Date;

  updatedAt: Date;
}



export const stripBrushAttributesLabels: {[key: string]: string} = {
  brushLength: "Brush Length (mm)",
  materialSpread: "Material Spread (mm)",
  materialOverallDiameter: "Material Overall Diameter (mm)",
  materialColour: "Material Colour",
  materialDiameter: "Material Diameter (mm)",
  materialType: "Material Type",
  topTip: "Top Tip",
  bottomTip: "Bottom Tip"
};


export const metalBrushAttributesLabels: {[key: string]: string} = {
  brushLength: 'Brush Length (mm)',
  materialBackingWidth: 'Material Backing Width (mm)',
  materialOverallHeight: 'Material Overall Height (mm)',
  materialBristleTrim: 'Material Bristle Trim (mm)',
  materialDiameter: 'Material Diameter (mm)',
  materialColour: 'Material Colour',
  materialType: 'Material Type',
  materialHolder: 'Material Holder'
}

export const rollerBrushAttributesLabels: {[key: string]: string} = {
  a: 'A (mm)',
  b: 'B (mm)',
  c: 'C (mm)',
  d: 'D (mm)',
  e: 'E (mm)',
  sample: 'Sample',
  filamentDia: 'Filament Diameter (mm)',
  squareWidth: 'Square Width (mm)',
  intDiameter: 'Internal Diameter (mm)',
  pinWidth: 'Pin Width (mm)',
  pinLength: 'Pin Length (mm)',
  pinGap: 'Pin Gap (mm)',
  keyWidth: 'Key Width (mm)'
}

export const stripBrushAttributes: {[key: string]: string} = {
  length: "Brush Length (mm)",
  width: "Width (mm)",
  backingHeight: "Backing Height (mm)",
  materialHeight: "Material Height (mm)",
  backingMaterial: "Backing Material",
  rowNumber: "Row Number",
  materialType: "Material Type",
  bristleMeasurementA: "Bristle Measurement A (mm)",
  bristleMeasurementB: "Bristle Measurement B (mm)",
  bristleMeasurementC: "Bristle Measurement C (mm)",
  materialColour: "Material Colour",
  overallHeight: "Overall Height (mm)",
  materialDiameter: "Material Diameter (mm)",
  bristleTrimHeight: "Bristle Trim Height (mm)"
}

export const specificationLabels: {[key: string]: {[key: string]: string}} = {
  "tube-brush": stripBrushAttributesLabels,
  "metal-backed-strip-brush": metalBrushAttributesLabels,
  "roller-brush": rollerBrushAttributesLabels,
  "strip-brush": stripBrushAttributesLabels
}

