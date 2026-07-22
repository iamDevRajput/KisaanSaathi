const mongoose = require("mongoose");

const eligibilitySchema = new mongoose.Schema(
  {
    state: { type: [String], default: ["All"] },
    landHolding: { type: [String], default: ["All"] },
    category: { type: [String], default: ["All"] },
    gender: { type: [String], default: ["All"] },
  },
  { _id: false }
);

const schemeSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    nameEn: { type: String, required: true },
    nameHi: { type: String },
    description: { type: String, required: true },
    highlightPrefix: { type: String },
    highlight: { type: String },
    category: { type: String, required: true },
    requiredDocs: { type: [String], default: [] },
    moreDocsCount: { type: Number, default: 0 },
    link: { type: String },
    eligibility: { type: eligibilitySchema, default: () => ({}) },
  },
  { timestamps: true }
);

const Scheme = mongoose.model("Scheme", schemeSchema);

async function getAllSchemes() {
  return Scheme.find().sort({ nameEn: 1 }).lean();
}

module.exports = {
  Scheme,
  getAllSchemes,
};
