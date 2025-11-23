import { createWorker } from "tesseract.js";
import path from "path";
import fs from "fs";

export const handleOCR = async (req, res) => {
  try {
    console.log("=== OCR REQUEST RECEIVED ===");
    console.log("Headers:", req.headers);
    console.log("File:", req.file);

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const imagePath = req.file.path;

    const worker = await createWorker();

    try {
      const {
        data: { text },
      } = await worker.recognize(imagePath);

      // delete uploaded file
      fs.unlinkSync(imagePath);

      return res.json({ sessionId: req.headers["x-session-id"], text });
    } finally {
      await worker.terminate(); // ensure worker is always terminated
    }
  } catch (err) {
    console.error("FULL OCR ERROR:", err);
    return res.status(500).json({ error: "OCR processing failed" });
  }
};
