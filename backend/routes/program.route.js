const router = require("express").Router();
const ctrl = require("../controllers/program.controller");
const { authenticate, authorizeAdmin } = require("../middlewares/auth");

const multer = require("multer");
const path = require("path");
const fs = require("fs");

const dir = path.join("uploads", "programs");
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, dir),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const uploadProgram = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) return cb(null, true);
    cb(new Error("Only image files (jpeg, jpg, png, webp) are allowed"));
  },
  limits: { fileSize: 5 * 1024 * 1024 },
}).fields([{ name: "image", maxCount: 1 }]);

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post(
  "/",
  authenticate,
  authorizeAdmin,
  uploadProgram,
  ctrl.validateProgram,
  ctrl.create
);

router.put(
  "/:id",
  authenticate,
  authorizeAdmin,
  uploadProgram,
  ctrl.validateProgram,
  ctrl.update
);

router.delete("/:id", authenticate, authorizeAdmin, ctrl.remove);

module.exports = router;
