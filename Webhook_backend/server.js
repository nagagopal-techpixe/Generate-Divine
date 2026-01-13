import express from "express";
import cors from "cors";
import multer from "multer";
import fetch from "node-fetch";
import FormData from "form-data";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// --------------------------------------------------
// BASIC APP SETUP
// --------------------------------------------------
const app = express();
const PORT = 5000;

// Needed for ES module __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Enable CORS
app.use(cors());
app.use(express.json());

// --------------------------------------------------
// TEMP IMAGE FOLDER SETUP
// --------------------------------------------------
const TEMP_DIR = path.join(__dirname, "uploads", "temp");

// Create folder if not exists
fs.mkdirSync(TEMP_DIR, { recursive: true });

// Serve temp images publicly
app.use("/temp-images", express.static(TEMP_DIR));

// --------------------------------------------------
// MULTER CONFIG (SAVE FILE TO DISK)
// --------------------------------------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, TEMP_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

// --------------------------------------------------
// WEBHOOK URL (YOUR REAL URL)
// --------------------------------------------------
const WEBHOOK_URL =
  "https://primary-production-429b.up.railway.app/webhook/a8009401-e46a-46d3-8b47-8978a14f6022";

// --------------------------------------------------
// MAIN API
// --------------------------------------------------
app.post("/api/generate", upload.single("referenceImage"), async (req, res) => {
  try {
    // -----------------------------
    // LOG INCOMING DATA
    // -----------------------------
    console.log("📥 Incoming body:", req.body);

    if (req.file) {
      console.log("📥 Incoming file:", {
        originalName: req.file.originalname,
        savedName: req.file.filename,
        path: req.file.path,
        size: req.file.size,
      });
    } else {
      console.log("📥 No file uploaded");
    }

    const { category, subCategory, style, count } = req.body;

    // --------------------------------------------------
    // CREATE TEMP IMAGE URL
    // --------------------------------------------------
  const tempImageUrl = req.file
  ? `http://webhook.bteam11.com/temp-images/${req.file.filename}`
  : null;

    // --------------------------------------------------
    // PREPARE FORM DATA (SEND TO WEBHOOK)
    // --------------------------------------------------
    const formData = new FormData();
    formData.append("category", category);
    formData.append("subCategory", subCategory);
    formData.append("style", style);
    formData.append("count", count);
    formData.append("timestamp", new Date().toISOString());

    if (tempImageUrl) formData.append("referenceImageUrl", tempImageUrl);

    if (req.file) {
      formData.append(
        "referenceImage",
        fs.createReadStream(req.file.path),
        req.file.filename
      );
    }

    // -----------------------------
    // LOG WEBHOOK INFO
    // -----------------------------
    console.log("🚀 Webhook POST →", WEBHOOK_URL);
    console.log("📦 Payload:", {
      ...req.body,
      referenceImageUrl: tempImageUrl,
      referenceImage: req.file ? req.file.filename : null,
    });

    // -----------------------------
    // SEND WEBHOOK
    // -----------------------------
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      body: formData,
      headers: formData.getHeaders(),
    });

    console.log("✅ Webhook response status:", response.status);

    let result;
    try {
      result = await response.json();
    } catch (err) {
      result = await response.text();
    }

    console.log("🎉 Webhook response body:", result);

    // --------------------------------------------------
    // AUTO-DELETE TEMP IMAGE AFTER 2 MINUTES
    // --------------------------------------------------
    if (req.file) {
      setTimeout(() => {
        fs.unlink(req.file.path, (err) => {
          if (err) {
            console.error(
              "❌ Failed to delete temp image:",
              req.file.filename,
              err
            );
          } else {
            console.log("🗑️ Temp image deleted:", req.file.filename);
          }
        });
      }, 2 * 60 * 1000); // 2 minutes
    }

    // --------------------------------------------------
    // RESPONSE TO FRONTEND
    // --------------------------------------------------
    res.json({
      success: true,
      imageUrl: tempImageUrl,
      webhookStatus: response.status,
      webhookResponse: result,
    });
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// --------------------------------------------------
// START SERVER
// --------------------------------------------------
app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
