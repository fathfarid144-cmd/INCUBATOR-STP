const router = require("express").Router();
const ctrl = require("../controllers/community.controller");
const { uploadCommunity } = require("../middlewares/upload");
const { authenticate, authorizeAdmin } = require("../middlewares/auth");

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post(
  "/",
  authenticate,
  authorizeAdmin,
  uploadCommunity,
  ctrl.validateCommunity,
  ctrl.create
);

router.put(
  "/:id",
  authenticate,
  authorizeAdmin,
  uploadCommunity,
  ctrl.validateCommunity,
  ctrl.update
);

router.delete("/:id", authenticate, authorizeAdmin, ctrl.remove);

module.exports = router;
