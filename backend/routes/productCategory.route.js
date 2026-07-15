const router = require("express").Router();
const ctrl = require("../controllers/productCategory.controller");
const { authenticate, authorizeAdmin } = require("../middlewares/auth");

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", authenticate, authorizeAdmin, ctrl.validateProductCategory, ctrl.create);
router.put("/:id", authenticate, authorizeAdmin, ctrl.validateProductCategory, ctrl.update);
router.delete("/:id", authenticate, authorizeAdmin, ctrl.remove);

module.exports = router;