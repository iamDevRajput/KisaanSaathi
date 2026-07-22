const express = require("express");
const router = express.Router();
const expertsController = require("../controllers/expertsController");

router.get("/", expertsController.listExperts);
router.get("/:id", expertsController.getExpert);
router.put("/:id", expertsController.updateExpertProfile);
router.put("/:id/password", expertsController.changePassword);
router.post("/:id/avatar", expertsController.uploadAvatar);
router.get("/:id/validate", expertsController.validateSession);

module.exports = router;
