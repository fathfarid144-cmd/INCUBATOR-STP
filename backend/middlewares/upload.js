const multer = require("multer");
const path = require("path");
const fs = require("fs");

const createStorage = (folder) => {
  const dir = path.join("uploads", folder);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  return multer.diskStorage({
    destination: (req, file, cb) => cb(null, dir),
    filename: (req, file, cb) => {
      const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, unique + path.extname(file.originalname));
    },
  });
};

const imageFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp/;
  const ext = allowed.test(path.extname(file.originalname).toLowerCase());
  const mime = allowed.test(file.mimetype);
  if (ext && mime) return cb(null, true);
  cb(new Error("Only image files (jpeg, jpg, png, webp) are allowed"));
};

const createUpload = (folder, fields) =>
  multer({
    storage: createStorage(folder),
    fileFilter: imageFilter,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  }).fields(fields);

module.exports = {
  uploadArticle: createUpload("articles", [{ name: "image", maxCount: 1 }]),
  uploadEvent: createUpload("events", [{ name: "image", maxCount: 1 }]),
  uploadMentor: createUpload("mentors", [{ name: "photo", maxCount: 1 }]),
  uploadTeam: createUpload("teams", [{ name: "photo", maxCount: 1 }]),
  uploadPartner: createUpload("partners", [{ name: "logo", maxCount: 1 }]),
  uploadTenant: createUpload("tenants", [{ name: "logo", maxCount: 1 },]),
  uploadProduct: createUpload("products", [{ name: "image", maxCount: 1 }]),
  uploadCommunity: createUpload("community", [{ name: "image", maxCount: 1 }]),
};