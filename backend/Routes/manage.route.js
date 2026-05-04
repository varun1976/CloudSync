import express from "express";
import { downloader, listFiles, uploader, deleteFile, checkStatus } from "../controllers/file.controller.js";

const router = express.Router();

router.get("/upload-url", uploader);
router.get("/files", listFiles);
router.get("/download-url", downloader);
router.delete("/delete-file", deleteFile);
router.get("/status", checkStatus);

export default router;