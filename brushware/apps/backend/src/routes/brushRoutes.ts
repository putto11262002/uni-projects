import express, { Router, Request, Response } from "express";
import  { Model } from "mongoose";
import {
  TubeBrushModel,
  StripBrushModel,
  RollerBrushModel,
  PlasticBrushModel,
  MetalBrushModel,
} from "../domains/brushModel"; // Import the Mongoose models from your models file

const router: Router = express.Router();

// Define a route for creating a brush
router.post("/create/:brushType", async (req: Request, res: Response) => {
  const brushType = req.params.brushType;
  const { name, description } = req.body;

  // Get the corresponding model based on brush type
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let BrushModel: Model<any> | null = null;

  switch (brushType) {
    case "tube-brush":
      BrushModel = TubeBrushModel;
      break;
    case "strip-brush":
      BrushModel = StripBrushModel;
      break;
    case "roller-brush":
      BrushModel = RollerBrushModel;
      break;
    case "plastic-core-roller-brush":
      BrushModel = PlasticBrushModel;
      break;
    case "metal-backed-strip-brush":
      BrushModel = MetalBrushModel;
      break;

    default:
      return res.status(400).json({ message: "Invalid brush type" });
  }

  if (!BrushModel) {
    return res.status(400).json({ message: "Invalid brush type" });
  }

  try {
    // Create a new brush document
    const brush = new BrushModel({ name, description });

    // Save the brush document to the database
    await brush.save();


    res.status(201).json({
      message: "Brush created successfully",
      brush: brush.toJSON(),
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
