const express = require("express");
const router = express.Router();
const cropController = require("../controllers/cropController");

router.post("/predict", cropController.predict);
router.get("/health", cropController.checkHealth);

module.exports = router;
