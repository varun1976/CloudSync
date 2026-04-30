import express from "express";
import { downloader, listFiles, uploader, deleteFile } from "../controllers/file.controller.js";

const router = express.Router();

router.get("/upload-url", uploader);
router.get("/files", listFiles);
router.get("/download-url", downloader);
router.delete("/delete-file", deleteFile);

export default router;