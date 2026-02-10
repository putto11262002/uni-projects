import path from "path";
import config from "../config";
import InvalidArgumentException from "../utils/exceptions/invalid-argument-exception";
import fs from "fs/promises";
import BrushFile from "../domains/brush-file";
export interface IFile {
  buffer: Buffer;
  mimetype: string;
  name: string;
  size: number;
}

export const createBrushFileService = async (file: IFile, brush: string) => {
  // Check if file has a valid mimetype
  if (
    ![
      "image/jpeg",
      "image/png",
      "model/gltf-binary",
      "model/obj",
      "model/mtl",
    ].includes(file.mimetype)
  ) {
    throw new InvalidArgumentException("Invalid file type");
  }

  // Generate a random file name
  const key = brush + "-" +
    Date.now().toString(36) +
    Math.floor(Math.random() * 16).toString(16) +
    "." +
    file.name.substring(file.name.lastIndexOf(".") + 1);

  // Move file from memory to disk
  await fs.writeFile(path.resolve(config.uploadPath, key), file.buffer);

  // Generate file url
  const url = config.serverURL + "/brushes/files/" + key;

  const mainExist = await BrushFile.exists({ brush: brush, main: true });

  const isImage = file.mimetype.split("/")[0] === "image"


  // Save file metadata to the database
  const createdBrushFile = await BrushFile.create({
    url,
    key,
    size: file.size,
    mimetype: file.mimetype,
    brush: brush,
    main: !mainExist && isImage,
  });

  return createdBrushFile;
};

export const setMainFileService = async (key: string) => {
  const file = await BrushFile.findOne({ key: key });
  if (!file) {
    throw new InvalidArgumentException("Invalid file key");
  }

  if (file.mimetype.split("/")[0] !== "image") {
    throw new InvalidArgumentException("Main files can only be images");
  }
  await BrushFile.updateOne({ key: key }, { $set: { main: true } });

  await BrushFile.updateMany(
    { brush: file.brush, key: { $ne: file.key } },
    { $set: { main: false } }
  );
};

export const deleteBrushFileService = async (key: string) => {
  const brushFile = await BrushFile.findOne({ key: key });
  if (!brushFile) {
    throw new InvalidArgumentException("Invalid file key");
  }

  if (brushFile.main) {
    throw new InvalidArgumentException("Cannot delete main brush file");
  }

  await fs.unlink(path.resolve(config.uploadPath, brushFile.key))

  await BrushFile.deleteOne({ key: key });
};
