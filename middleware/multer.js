import multer from "multer";
import path from "path";
import fs from "fs";

// Ensure uploads folder exists
const uploadPath = "uploads/";
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);
}

const storage = multer.diskStorage({
  destination: function (req, file, callback) {
    callback(null, uploadPath); // Save files in /uploads
  },
  filename: function (req, file, callback) {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    callback(null, uniqueName + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

export default upload;
