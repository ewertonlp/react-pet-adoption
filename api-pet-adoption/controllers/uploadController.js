import path from "path";
import fs from "fs";
import multer from "multer";

// configure multer storage to /uploads (create dir if not exists)
const uploadDir = path.resolve("uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = `${Date.now()}-${Math.random().toString(36).substring(2,8)}${ext}`;
    cb(null, name);
  }
});

export const uploadMiddleware = multer({ storage });

export default {
  // POST /api/uploads (multipart form-data file field "file")
  async uploadFile(req, res) {
    try {
      // multer populates req.file
      if (!req.file) return res.status(400).json({ message: "No file" });
      // return a URL (in dev we can serve statically /uploads)
      const url = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
      return res.status(201).json({ url, filename: req.file.filename });
    } catch (err) {
      return res.status(500).json({ message: "Upload error", error: err.message });
    }
  }
};
