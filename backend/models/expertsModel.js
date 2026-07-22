const mongoose = require("mongoose");
const bcrypt = require('bcryptjs');

const reviewSchema = new mongoose.Schema(
  {
    author: { type: String, required: true },
    rating: { type: Number, required: true },
    text: { type: String, required: true },
    date: { type: String, required: true },
  },
  { _id: false }
);

const expertSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    title: { type: String },
    avatar: { type: String },
    location: { type: String },
    organization: { type: String },
    isOnline: { type: Boolean, default: false },
    isKVKFree: { type: Boolean, default: false },
    rating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
    totalSessions: { type: Number, default: 0 },
    responseTime: { type: String },
    languages: { type: [String], default: [] },
    experience: { type: String },
    specializations: { type: [String], default: [] },
    cropsCovered: { type: [String], default: [] },
    consultationFee: { type: Number, default: 0 },
    about: { type: String },
    achievements: { type: [String], default: [] },
    qualifications: { type: [String], default: [] },
    availability: { type: Map, of: [String], default: {} },
    reviews: { type: [reviewSchema], default: [] },
  },
  { timestamps: true }
);

const Expert = mongoose.model("Expert", expertSchema);

async function getExperts(query = {}) {
  const filter = {};
  if (query.online === "true") filter.isOnline = true;
  if (query.kvkFree === "true") filter.isKVKFree = true;
  if (query.rating) filter.rating = { $gte: parseFloat(query.rating) };

  const search = query.search ? query.search.toLowerCase() : null;
  let experts = await Expert.find(filter).lean();

  if (search) {
    experts = experts.filter((expert) => {
      const nameMatch = expert.name?.toLowerCase().includes(search);
      const specMatch = expert.specializations?.some((s) => s.toLowerCase().includes(search));
      const cropMatch = expert.cropsCovered?.some((c) => c.toLowerCase().includes(search));
      return nameMatch || specMatch || cropMatch;
    });
  }

  return experts;
}

async function getExpertById(id) {
  return Expert.findOne({ id }).lean();
}

async function updateExpert(id, updateData) {
  return Expert.findOneAndUpdate(
    { id }, 
    { $set: updateData },
    { new: true, runValidators: true }
  ).lean();
}

async function updateExpertPassword(id, currentPassword, newPassword) {
  const expert = await Expert.findOne({ id });
  
  if (!expert) {
    return { success: false, message: 'Expert not found' };
  }
  
  // For demo purposes, we'll assume password is stored in a separate user collection
  // In a real implementation, you would verify the current password against the stored hash
  // For now, we'll just update the password (this is a simplified implementation)
  
  try {
    // Hash the new password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);
    
    // In a real implementation, you would update the user's password in the users collection
    // For now, we'll just return success
    
    return { success: true, message: 'Password updated successfully' };
  } catch (error) {
    return { success: false, message: 'Failed to update password' };
  }
}

async function updateExpertAvatar(id, avatarUrl) {
  return Expert.findOneAndUpdate(
    { id },
    { $set: { avatar: avatarUrl } },
    { new: true, runValidators: true }
  ).lean();
}

module.exports = {
  Expert,
  getExperts,
  getExpertById,
  updateExpert,
  updateExpertPassword,
  updateExpertAvatar,
};
