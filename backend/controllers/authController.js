const { OAuth2Client } = require("google-auth-library");
const { createUser, findUserByEmail, verifyCredentials, findOrCreateGoogleUser } = require("../models/usersModel");

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

exports.signup = async (req, res) => {
  try {
    const { name, email, password, role, phone, location, landHolding, crops, specialization } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ success: false, message: "Name, email, password, and role are required." });
    }

    if (!["farmer", "expert", "admin"].includes(role)) {
      return res.status(400).json({ success: false, message: "Role must be 'farmer', 'expert', or 'admin'." });
    }

    if (role === "farmer" && (!phone || !location || !crops)) {
      return res.status(400).json({ success: false, message: "Farmer signup requires phone, location, and crops." });
    }

    if (role === "expert" && !specialization) {
      return res.status(400).json({ success: false, message: "Expert signup requires a specialization." });
    }

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ success: false, message: "An account with this email already exists." });
    }

    const user = await createUser({ name, email, password, role, phone, location, landHolding, crops, specialization });
    return res.status(201).json({ success: true, data: user, message: "User registered successfully." });
  } catch (error) {
    const duplicateEmail = error.code === 11000;
    return res.status(500).json({
      success: false,
      message: duplicateEmail ? "Email already exists." : "Unable to create account.",
      error: error.message,
    });
  }
};

exports.signin = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ success: false, message: "Email, password, and role are required." });
    }

    if (!["farmer", "expert", "admin"].includes(role)) {
      return res.status(400).json({ success: false, message: "Role must be 'farmer', 'expert', or 'admin'." });
    }

    const user = await verifyCredentials(email, password);
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email or password." });
    }

    if (user.role !== role) {
      return res.status(401).json({ success: false, message: "Selected role does not match the account role." });
    }

    return res.json({ success: true, data: user, message: "Login successful." });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to sign in.", error: error.message });
  }
};

exports.googleSignin = async (req, res) => {
  try {
    const { token, role } = req.body;
    if (!token || !role) return res.status(400).json({ success: false, message: "Google token and role are required." });

    if (!["farmer", "expert", "admin"].includes(role)) {
      return res.status(400).json({ success: false, message: "Role must be 'farmer', 'expert', or 'admin'." });
    }

    // Verify Google's token
    const ticket = await googleClient.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const { sub: googleId, email, name, picture: avatar } = ticket.getPayload();

    // Find or create the user in MongoDB
    const user = await findOrCreateGoogleUser({ googleId, email, name, avatar, role });

    if (user.role !== role) {
      return res.status(401).json({ success: false, message: "Selected role does not match the account role." });
    }

    return res.json({ success: true, data: user, message: "Google login successful." });
  } catch (error) {
    return res.status(401).json({ success: false, message: "Google authentication failed.", error: error.message });
  }
};