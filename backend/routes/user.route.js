const router = require("express").Router();
const ctrl = require("../controllers/user.controller");
const { authenticate, authorizeAdmin } = require("../middlewares/auth");

router.get("/", authenticate, authorizeAdmin, ctrl.getAll);
router.get("/:id", authenticate, authorizeAdmin, ctrl.getById);
router.delete("/:id", authenticate, authorizeAdmin, ctrl.remove);
router.patch("/:id/role", authenticate, authorizeAdmin, ctrl.updateRole);

module.exports = router;
