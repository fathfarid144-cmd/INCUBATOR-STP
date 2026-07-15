const router = require("express").Router();
const ctrl = require("../controllers/event.controller");
const { uploadEvent } = require("../middlewares/upload");
const { authenticate, authorizeAdmin } = require("../middlewares/auth");

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", authenticate, authorizeAdmin, uploadEvent, ctrl.validateEvent, ctrl.create);
router.put("/:id", authenticate, authorizeAdmin, uploadEvent, ctrl.validateEvent, ctrl.update);
router.delete("/:id", authenticate, authorizeAdmin, ctrl.remove);

module.exports = router;