// Expert API Service
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api';

// Get current expert from localStorage
const getCurrentExpert = () => {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem("kisansathiUser") || "null");
  } catch {
    return null;
  }
};

// Generic API request helper
const apiRequest = async (endpoint, options = {}) => {
  const expert = getCurrentExpert();
  const token = expert?.token;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
    },
    ...options,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Get expert profile by ID
export const getExpertProfile = async (expertId) => {
  try {
    const response = await apiRequest(`/experts/${expertId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching expert profile:', error);
    throw error;
  }
};

// Update expert profile
export const updateExpertProfile = async (expertId, profileData) => {
  try {
    const response = await apiRequest(`/experts/${expertId}`, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
    return response.data;
  } catch (error) {
    console.error('Error updating expert profile:', error);
    throw error;
  }
};

// Change expert password
export const changeExpertPassword = async (expertId, passwordData) => {
  try {
    const response = await apiRequest(`/experts/${expertId}/password`, {
      method: 'PUT',
      body: JSON.stringify(passwordData),
    });
    return response.data;
  } catch (error) {
    console.error('Error changing password:', error);
    throw error;
  }
};

// Upload expert avatar
export const uploadExpertAvatar = async (expertId, file) => {
  try {
    const formData = new FormData();
    formData.append('avatar', file);
    
    const expert = getCurrentExpert();
    const token = expert?.token;
    
    const response = await fetch(`${API_BASE_URL}/experts/${expertId}/avatar`, {
      method: 'POST',
      headers: {
        ...(token && { 'Authorization': `Bearer ${token}` }),
      },
      body: formData,
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }
    
    return data.data;
  } catch (error) {
    console.error('Error uploading avatar:', error);
    throw error;
  }
};

// Validate expert session
export const validateExpertSession = async () => {
  try {
    const expert = getCurrentExpert();
    if (!expert || !expert.id) {
      throw new Error('No expert session found');
    }
    
    const response = await apiRequest(`/experts/${expert.id}/validate`);
    return response.data;
  } catch (error) {
    console.error('Error validating session:', error);
    // Clear invalid session
    localStorage.removeItem('kisansathiUser');
    throw error;
  }
};

export default {
  getExpertProfile,
  updateExpertProfile,
  changeExpertPassword,
  uploadExpertAvatar,
  validateExpertSession,
};
