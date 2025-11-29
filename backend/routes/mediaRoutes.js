import express from "express";
import multer from "multer";
import Media from "../models/Media.js";

const router = express.Router();

// Storage engine
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// Upload endpoint
router.post("/", upload.single("file"), async (req, res) => {
  console.log("FILE:", req.file); // <- IMPORTANT LOG
  console.log("BODY:", req.body);

  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const newMedia = new Media({
    title: req.body.title,
    caption: req.body.caption,
    filename: req.file.filename
  });

  await newMedia.save();
  res.json(newMedia);
});

// Get all media
router.get("/", async (req, res) => {
  const items = await Media.find().sort({ createdAt: -1 });
  res.json(items);
});

export default router;
