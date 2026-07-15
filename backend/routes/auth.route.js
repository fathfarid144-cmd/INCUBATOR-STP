const router = require("express").Router();
const ctrl = require("../controllers/auth.controller");
const { authenticate, authorizeAdmin } = require("../middlewares/auth");

router.post("/register", ctrl.validateRegister, ctrl.register);
router.post("/login", ctrl.validateLogin, ctrl.login);
router.get("/me", authenticate, ctrl.me);
router.put("/password", authenticate, ctrl.validateUpdatePassword, ctrl.updatePassword);

module.exports = router;