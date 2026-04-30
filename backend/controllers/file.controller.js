import s3 from "../config/s3.config.js";

export const downloader = async (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({ error: "Missing file name" });
  }

  const params = {
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: name,
    Expires: 60,
  };

  try {
    const url = s3.getSignedUrl("getObject", params);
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

  const params = {
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: name,
    Expires: 60,
  };

  try {
    const url = s3.getSignedUrl("putObject", params);
    res.json({ url });
  } catch (err) {
    res.status(500).json({ error: "Failed to generate upload URL" });
  }
};

export const listFiles = async (req, res) => {
  try {
    const data = await s3
      .listObjectsV2({
        Bucket: process.env.AWS_BUCKET_NAME,
      })
      .promise();

    const files = data.Contents.map((file) => ({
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

  const params = {
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: name,
  };

  try {
    await s3.deleteObject(params).promise();
    res.json({ message: "File deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete file" });
  }
};