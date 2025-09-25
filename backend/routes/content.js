

import express from "express";
import multer from "multer";
import path from "path";
import File from "../models/File.js";
import { processFileContent, processUrlContent, analyzeText, rewriteText } from "../services/processor.js";
import { body, validationResult } from "express-validator";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });


// Upload and process file
router.post(
  "/upload",
  upload.single("file"),
  body("literacyLevel").optional().isString().trim().escape(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      if (!req.file) return res.status(400).json({ error: "No file uploaded" });
      const { literacyLevel } = req.body;
      const result = await processFileContent(req.file, literacyLevel);
      const fileDoc = await File.create({
        originalName: req.file.originalname,
        filename: req.file.filename,
        path: req.file.path,
        mimetype: req.file.mimetype,
        size: req.file.size,
        processedText: result.text,
        readabilityScore: result.score,
        literacyLevel: result.level,
      });
      res.json(fileDoc);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Process content from URL
router.post(
  "/url",
  body("url").isURL().trim(),
  body("literacyLevel").optional().isString().trim().escape(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const { url, literacyLevel } = req.body;
      const result = await processUrlContent(url, literacyLevel);
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Analyze text readability and suggest level
router.post(
  "/analyze",
  body("text").isString().trim().notEmpty(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const { text } = req.body;
      const result = analyzeText(text);
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Rewrite text at chosen literacy level (AI-based)
router.post(
  "/rewrite",
  body("text").isString().trim().notEmpty(),
  body("targetLevel").isString().trim().notEmpty(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const { text, targetLevel } = req.body;
      const rewritten = await rewriteText(text, targetLevel);
      res.json({ rewritten });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

export default router;
