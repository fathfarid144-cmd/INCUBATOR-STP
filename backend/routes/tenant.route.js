const router = require("express").Router();
const ctrl = require("../controllers/tenant.controller");
const { uploadTenant } = require("../middlewares/upload");
const { authenticate, authorizeAdmin } = require("../middlewares/auth");

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", authenticate, authorizeAdmin, uploadTenant, ctrl.validateTenant, ctrl.create);
router.put("/:id", authenticate, authorizeAdmin, uploadTenant, ctrl.validateTenant, ctrl.update);
router.delete("/:id", authenticate, authorizeAdmin, ctrl.remove);

module.exports = router;