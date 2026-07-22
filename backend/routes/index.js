const express = require("express");
const router = express.Router();

const cropRoutes = require("./cropPrediction");
const schemesRoutes = require("./schemes");
const expertsRoutes = require("./experts");
const bookingsRoutes = require("./bookings");
const authRoutes = require("./auth");

router.use("/crop", cropRoutes);
router.use("/schemes", schemesRoutes);
router.use("/experts", expertsRoutes);
router.use("/bookings", bookingsRoutes);
router.use("/auth", authRoutes);

module.exports = router;
