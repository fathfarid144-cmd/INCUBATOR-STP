const router = require("express").Router();
const ctrl = require("../controllers/stats.controller");
const { authenticate, authorizeAdmin } = require("../middlewares/auth");

router.get("/", authenticate, authorizeAdmin, ctrl.getStats);

module.exports = router;
