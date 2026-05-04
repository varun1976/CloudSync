import s3 from "../config/s3.config.js";
import { 
  ListObjectsV2Command, 
  PutObjectCommand, 
  GetObjectCommand, 
  DeleteObjectCommand 
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export const downloader = async (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({ error: "Missing file name" });
  }

  try {
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: name,
    });
    const url = await getSignedUrl(s3, command, { expiresIn: 60 });
    res.json({ url });
  } catch (err) {
    res.status(500).json({ error: "Failed to generate download URL" });
  }
};

export const uploader = async (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({ error: "Missing file name" });
  }

  try {
    const command = new PutObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: name,
    });
    const url = await getSignedUrl(s3, command, { expiresIn: 60 });
    res.json({ url });
  } catch (err) {
    res.status(500).json({ error: "Failed to generate upload URL" });
  }
};

export const listFiles = async (req, res) => {
  try {
    const command = new ListObjectsV2Command({
      Bucket: process.env.AWS_BUCKET_NAME,
    });
    const data = await s3.send(command);

    const files = (data.Contents || []).map((file) => ({
      name: file.Key,
      size: file.Size,
      lastModified: file.LastModified,
    }));

    res.json(files);
  } catch (err) {
    res.status(500).json({ error: "Failed to list files" });
  }
};

export const deleteFile = async (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({ error: "Missing file name" });
  }

  try {
    const command = new DeleteObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: name,
    });
    await s3.send(command);
    res.json({ message: "File deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete file" });
  }
};

export const checkStatus = async (req, res) => {
  try {
    const command = new ListObjectsV2Command({
      Bucket: process.env.AWS_BUCKET_NAME,
      MaxKeys: 1
    });
    await s3.send(command);
    res.json({ connected: true });
  } catch (err) {
    console.error("S3 Health Check Failed:", err.message);
    // Return 200 with connected: false to avoid console errors in the browser
    res.status(200).json({ connected: false, error: err.message });
  }
};