import express from "express"
import { handleDeleteBrushFile, handleDownloadBrushFileByKey, handleGetBrushFiles, handleSetMainFile, handleUploadBrushFile } from "../handlers/brush-file-handler"
const router = express.Router()

router.post("/api/brushes/files", handleUploadBrushFile)

router.delete("/api/brushes/files/:key", handleDeleteBrushFile)

router.get("/api/brushes/files", handleGetBrushFiles)

router.get("/brushes/files/:key", handleDownloadBrushFileByKey)

router.post("/api/brushes/files/:key/main", handleSetMainFile)

export default router;