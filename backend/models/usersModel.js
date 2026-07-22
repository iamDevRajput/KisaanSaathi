const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const SALT_ROUNDS = 10;

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, required: true, enum: ["farmer", "expert", "admin"] },
  phone: { type: String, trim: true },
  location: { type: String, trim: true },
  landHolding: { type: String, trim: true, default: "Marginal" },
  crops: { type: String, trim: true },
  specialization: { type: String, trim: true },
  googleId: { type: String, default: null },
  createdAt: { type: Date, default: Date.now },
});

userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.passwordHash;
  delete obj.__v;
  return obj;
};

const User = mongoose.model("User", userSchema);

exports.createUser = async (userData) => {
  const passwordHash = await bcrypt.hash(userData.password, SALT_ROUNDS);
  const user = await User.create({
    ...userData,
    email: userData.email.toLowerCase(),
    passwordHash,
  });
  return user;
};

exports.findUserByEmail = (email) => {
  return User.findOne({ email: email.toLowerCase() });
};

exports.verifyCredentials = async (email, password) => {
  const user = await exports.findUserByEmail(email);
  if (!user) return null;
  const match = await bcrypt.compare(password, user.passwordHash);
  return match ? user : null;
};

exports.findOrCreateGoogleUser = async ({ googleId, email, name, avatar, role }) => {
  let user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    // Brand new user — create with selected role
    user = await User.create({
      name,
      email: email.toLowerCase(),
      passwordHash: "GOOGLE_AUTH",   // placeholder, never used for login
      role,
      googleId,
      avatar,
    });
  } else if (!user.googleId) {
    // Existing email/password user — link Google to their account
    user.googleId = googleId;
    await user.save();
  }

  return user;
};
