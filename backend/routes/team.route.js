const router = require("express").Router();
const ctrl = require("../controllers/team.controller");
const { uploadTeam } = require("../middlewares/upload");
const { authenticate, authorizeAdmin } = require("../middlewares/auth");

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", authenticate, authorizeAdmin, uploadTeam, ctrl.validateTeam, ctrl.create);
router.put("/:id", authenticate, authorizeAdmin, uploadTeam, ctrl.validateTeam, ctrl.update);
router.delete("/:id", authenticate, authorizeAdmin, ctrl.remove);

module.exports = router;