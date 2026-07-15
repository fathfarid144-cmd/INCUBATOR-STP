const router = require("express").Router();
const ctrl = require("../controllers/product.controller");
const { uploadProduct } = require("../middlewares/upload");
const { authenticate, authorizeAdmin } = require("../middlewares/auth");

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", authenticate, authorizeAdmin, uploadProduct, ctrl.validateProduct, ctrl.create);
router.put("/:id", authenticate, authorizeAdmin, uploadProduct, ctrl.validateProduct, ctrl.update);
router.delete("/:id", authenticate, authorizeAdmin, ctrl.remove);

module.exports = router;