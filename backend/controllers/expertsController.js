const { getExperts, getExpertById, updateExpert, updateExpertPassword, updateExpertAvatar } = require("../models/expertsModel");
const bcrypt = require('bcryptjs');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configure multer for avatar uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(__dirname, '../uploads/avatars');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'expert-' + req.params.id + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: function (req, file, cb) {
    // Allow only image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

exports.listExperts = async (req, res) => {
  try {
    const experts = await getExperts(req.query);
    return res.json({ success: true, data: experts, total: experts.length });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load experts.", error: error.message });
  }
};

exports.getExpert = async (req, res) => {
  try {
    const expert = await getExpertById(req.params.id);
    if (!expert) {
      return res.status(404).json({ success: false, message: "Expert not found" });
    }
    return res.json({ success: true, data: expert });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load expert details.", error: error.message });
  }
};

exports.updateExpertProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    // Remove sensitive fields that shouldn't be updated directly
    delete updateData.password;
    delete updateData.id;
    
    const updatedExpert = await updateExpert(id, updateData);
    if (!updatedExpert) {
      return res.status(404).json({ success: false, message: "Expert not found" });
    }
    
    return res.json({ 
      success: true, 
      data: updatedExpert,
      message: "Profile updated successfully" 
    });
  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      message: "Unable to update profile.", 
      error: error.message 
    });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ 
        success: false, 
        message: "Current password and new password are required" 
      });
    }
    
    // Password strength validation
    if (newPassword.length < 8) {
      return res.status(400).json({ 
        success: false, 
        message: "New password must be at least 8 characters long" 
      });
    }
    
    if (!/[A-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
      return res.status(400).json({ 
        success: false, 
        message: "New password must contain at least one uppercase letter and one number" 
      });
    }
    
    const result = await updateExpertPassword(id, currentPassword, newPassword);
    
    if (!result.success) {
      return res.status(400).json({ 
        success: false, 
        message: result.message 
      });
    }
    
    return res.json({ 
      success: true, 
      message: "Password updated successfully" 
    });
  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      message: "Unable to change password.", 
      error: error.message 
    });
  }
};

exports.uploadAvatar = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Use multer middleware to handle file upload
    upload.single('avatar')(req, res, async (err) => {
      if (err) {
        return res.status(400).json({ 
          success: false, 
          message: err.message || "File upload failed" 
        });
      }
      
      if (!req.file) {
        return res.status(400).json({ 
          success: false, 
          message: "No file uploaded" 
        });
      }
      
      try {
        // Create avatar URL
        const avatarUrl = `/uploads/avatars/${req.file.filename}`;
        
        // Update expert's avatar in database
        const updatedExpert = await updateExpertAvatar(id, avatarUrl);
        
        if (!updatedExpert) {
          // Clean up uploaded file if expert not found
          fs.unlinkSync(req.file.path);
          return res.status(404).json({ 
            success: false, 
            message: "Expert not found" 
          });
        }
        
        return res.json({ 
          success: true, 
          data: { avatarUrl },
          message: "Avatar uploaded successfully" 
        });
      } catch (updateErr) {
        // Clean up uploaded file on error
        fs.unlinkSync(req.file.path);
        return res.status(500).json({ 
          success: false, 
          message: "Unable to update avatar.", 
          error: updateErr.message 
        });
      }
    });
  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      message: "Unable to upload avatar.", 
      error: error.message 
    });
  }
};

exports.validateSession = async (req, res) => {
  try {
    const { id } = req.params;
    const expert = await getExpertById(id);
    
    if (!expert) {
      return res.status(404).json({ 
        success: false, 
        message: "Expert not found" 
      });
    }
    
    // Return basic expert info for session validation
    return res.json({ 
      success: true, 
      data: {
        id: expert.id,
        name: expert.name,
        email: expert.email,
        role: 'expert'
      }
    });
  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      message: "Unable to validate session.", 
      error: error.message 
    });
  }
};
