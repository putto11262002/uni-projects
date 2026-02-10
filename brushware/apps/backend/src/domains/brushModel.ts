import mongoose, { Document } from 'mongoose';

// Common Brush Fields
interface CommonBrushFields {
    length?: number;
    spread?: number;
    diameter?: number;
    materialColour?: string;
    materialThickness?: number;
    materialType?: string;
    tip?: string;
    bottomTip?: string;
    generalComments?: string;
    selectedBrush?: string;
  }


// Roller Brush Schema
interface RollerBrushSubmission extends Document, CommonBrushFields {
  a?: number;
  b?: number;
  c?: number;
  d?: number;
  e?: number;
  quantity?: number;
  sample?: string;
  filamentDia?: number;
  squareWidth?: number;
  intDiameter?: number;
  pinWidth?: number;
  pinLength?: number;
  pinGap?: number;
  keyWidth?: number;
}

const RollerBrushSchema = new mongoose.Schema<RollerBrushSubmission>({
  selectedBrush: String,
  a: Number,
  b: Number,
  c: Number,
  d: Number,
  e: Number,
  quantity: Number,
  sample: String,
  filamentDia: Number,
  squareWidth: Number,
  intDiameter: Number,
  pinWidth: Number,
  pinLength: Number,
  pinGap: Number,
  keyWidth: Number,

});

// Tube Brush Schema
interface TubeBrushSubmission extends Document, CommonBrushFields {
    length?: number;
    spread?: number;
    diameter?: number;
    materialColour?: string;
    materialThickness?: number;
    tip?: string;
    bottomTip?: string;
    generalComments?: string;
  }

  const TubeBrushSchema = new mongoose.Schema<TubeBrushSubmission>({
    selectedBrush: String,
    length: Number,
    spread: Number,
    diameter: Number,
    materialColour: String,
    materialThickness: Number,
    tip: String,
    bottomTip: String,
    generalComments: String,

  });

// Metal Brush Schema
interface MetalBrushSubmission extends Document, CommonBrushFields {
    selectedBrush: string;
    brushLength: number;
    materialBackingWidth: string;
    materialOverallHeight: number;
    materialBristleTrim: number;
    materialDiameter: number;
    materialColour: string;
    materialType: string;
    materialHolder: string;
    comment?: string;
    // metalType: string;
    // metalThickness: string;
  }

  const MetalBrushSchema = new mongoose.Schema<MetalBrushSubmission>({
    selectedBrush: String,
    brushLength: Number,
    materialBackingWidth: String,
    materialOverallHeight: Number,
    materialBristleTrim: Number,
    materialDiameter: Number,
    materialColour: String,
    materialType: String,
    materialHolder: String,
    comment: String,
    // metalType: String,
    // metalThickness: String,

  });

// Plastic Brush Schema
interface PlasticBrushSubmission extends Document, CommonBrushFields {
  selectedBrush?: string,
  a?: number,
  b?: number,
  c?: number,
  d?: number,
  e?: number,
  driveShaft?: string,
  sample?: string,
  materialType: string,
  guage?: number,
  trim?: string,
  trimStyle?: number,
  keywayWidth?: number,

}

const PlasticBrushSchema = new mongoose.Schema<PlasticBrushSubmission>({
  selectedBrush: String,
  a: Number,
  b: Number,
  c: Number,
  d: Number,
  e: Number,
  driveShaft: String,
  sample: String,
  materialType: String,
  guage: Number,
  trim: String,
  trimStyle: Number,
  keywayWidth: Number,

});

// Strip Brush Schema
interface StripBrushSubmission extends Document, CommonBrushFields {
  selectedBrush: string;
  length: number;
  width: number;
  materialHeight: number;
  backingHeight: number;
  plasticOrWood: string;
  howManyRows: string;
  overallBrushHeight: number;
  bristleTrimHeight: number;
  materialDiameter: number;
  materialColour: string;
  materialType: string;
  generalComments: string;
}

const StripBrushSchema = new mongoose.Schema<StripBrushSubmission>({
  selectedBrush: String,
  length: Number,
  width: Number,
  materialHeight: Number,
  backingHeight: Number,
  plasticOrWood: String,
  howManyRows: String,
  overallBrushHeight: Number,
  bristleTrimHeight: Number,
  materialDiameter: Number,
  materialColour: String,
  materialType: String,
  generalComments: String,

});


export const RollerBrushModel = mongoose.model<RollerBrushSubmission>(
  'RollerBrushSubmission',
  RollerBrushSchema
);

export const TubeBrushModel = mongoose.model<TubeBrushSubmission>(
  'TubeBrushSubmission',
  TubeBrushSchema
);

export const MetalBrushModel = mongoose.model<MetalBrushSubmission>(
  'MetalBrushSubmission',
  MetalBrushSchema
);

export const PlasticBrushModel = mongoose.model<PlasticBrushSubmission>(
  'PlasticBrushSubmission',
  PlasticBrushSchema
);

export const StripBrushModel = mongoose.model<StripBrushSubmission>(
  'StripBrushSubmission',
  StripBrushSchema
);
