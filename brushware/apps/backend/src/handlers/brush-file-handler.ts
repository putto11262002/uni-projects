import express from "express";
import { UploadedFile } from "express-fileupload";
import InvalidArgumentException from "../utils/exceptions/invalid-argument-exception";
import BrushFile from "../domains/brush-file";
import path from "path";
import { string, z } from "zod";
import ValidationException from "../utils/exceptions/validation-exception";
import mongoose from "mongoose";
import { IBrushFile } from "../types/brush-file";
import { createReadStream, fstat } from "fs";
import { createBrushFileService, deleteBrushFileService, setMainFileService } from "../services/brush-file-service";
import config from "../config";



const UploadFileBodySchema = z.object({
  brush: z.string(),
  group: z.string().optional(),
});

/**
 * Extract file from the incoming request, validate the request body and file's mimetype.
 * If the request was valid, the file is saved to disk and a file object is stored to the database.
 * The valid mimetype are image/jpeg, image/png, model/gltf-binary, model/obj, model/mtl.
 * @param req Request
 * @param res Response
 * @param next NextFunction
 */
export const handleUploadBrushFile = async (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => {
  try {
    // Check for file in the request
    const file = Array.isArray(req?.files?.file)
      ? req.files?.file?.[0]
      : req.files?.file;
    if (!file) {
      return next(new InvalidArgumentException("File must not be empty"));
    }

    // Validate request body
    const bodyValRes = UploadFileBodySchema.safeParse(req.body);
    if (!bodyValRes.success) {
      return next(new ValidationException(bodyValRes.error.format()));
    }
    
    const body = bodyValRes.data;

    const createdBrushFile = await createBrushFileService(
      {
        buffer: file.data,
        mimetype: file.mimetype,
        size: file.size,
        name: file.name,
      },
      body.brush
    );

    return res.json({ data: createdBrushFile });
  } catch (err) {
    return next(err);
  }
};

/**
 * Get a list of brush files metadata
 * @param req Request
 * @param res Response
 * @param next NextFunction
 */
export const handleGetBrushFiles = async (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => {
  try {
    const { group, brush, mimetype, main } = req.query;
    const filter: mongoose.FilterQuery<IBrushFile> = {};

    if (group) {
      filter.group = group;
    }

    if (brush) {
      filter.brush = brush;
    }

    if (mimetype) {
      filter.mimetype = { $regex: mimetype, $options: "i" };
    }

    if (main) {
      filter.main = main === "true" ? true : false;
    }

    const brushFiles = await BrushFile.find(filter);

    return res.json({ data: brushFiles });
  } catch (err) {
    return next(err);
  }
};

export const handleDownloadBrushFileByKey = async (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => {
  try {
    const key = req.params.key;
    const file = await BrushFile.findOne({ key });
    if (!file) {
      return next(new InvalidArgumentException("Invalid key"));
    }

    res.setHeader("Content-Type", file.mimetype);
    res.set('Cache-Control', 'public, max-age=3600'); // Cache for 1 hour
    
    const readStream = createReadStream(path.resolve(config.uploadPath, file.key));
    readStream.pipe(res);

    readStream.on("error", (err) => {
      return next(err);
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Delete file by key. If file does not exist or file is the main file error is throw to the global handler.
 * @param req Request
 * @param res Response
 * @param next NextFunction
 */
export const handleDeleteBrushFile = async (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => {
  try {
   await deleteBrushFileService(req.params.key)

    return res.sendStatus(204);
  } catch (err) {
    return next(err);
  }
};

export const handleSetMainFile = async (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => {
  try {
    await setMainFileService(req.params.key)

    return res.sendStatus(204);
  } catch (err) {
    return next(err);
  }
};
