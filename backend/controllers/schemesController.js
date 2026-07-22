const { getAllSchemes } = require("../models/schemesModel");

exports.listSchemes = async (req, res) => {
  try {
    const schemes = await getAllSchemes();
    return res.json({ success: true, data: schemes });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load schemes.", error: error.message });
  }
};
