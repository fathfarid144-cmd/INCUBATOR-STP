const router = require("express").Router();
const ctrl = require("../controllers/article.controller");
const { uploadArticle } = require("../middlewares/upload");
const { authenticate, authorizeAdmin } = require("../middlewares/auth");

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post(
  "/",
  authenticate,
  authorizeAdmin,
  uploadArticle,
  ctrl.validateArticle,
  ctrl.create
);

router.put(
  "/:id",
  authenticate,
  authorizeAdmin,
  uploadArticle,
  ctrl.validateArticle,
  ctrl.update
);

router.delete("/:id", authenticate, authorizeAdmin, ctrl.remove);

module.exports = router;