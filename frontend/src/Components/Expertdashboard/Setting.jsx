import { useState, useRef, useEffect } from "react";
import {
  User, Camera, Save, Check, Loader2,
  KeyRound, Eye, EyeOff, ShieldCheck, AlertCircle,
  Award, Briefcase, MapPin, Mail, Phone,
} from "lucide-react";
import { ExpertPageHeader } from "../../Pages/Expertdash/Expertdash";
import { 
  getExpertProfile, 
  updateExpertProfile, 
  changeExpertPassword, 
  uploadExpertAvatar,
  validateExpertSession 
} from "../../Utils/expertApi";

const getStoredUser = () => {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem("kisansathiUser") || "null");
  } catch {
    return null;
  }
};

/* ── Password strength helper ── */
const getStrength = (p) => {
  if (!p) return 0;
  let s = 0;
  if (p.length >= 8) s++;
  if (/[A-Z]/.test(p)) s++;
  if (/[0-9]/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s;
};
const strengthMeta = [
  null,
  { label: "Weak",   bar: "w-1/4",  color: "bg-red-400",    text: "text-red-500"    },
  { label: "Fair",   bar: "w-2/4",  color: "bg-yellow-400", text: "text-yellow-600" },
  { label: "Good",   bar: "w-3/4",  color: "bg-blue-400",   text: "text-blue-600"   },
  { label: "Strong", bar: "w-full", color: "bg-green-500",  text: "text-green-600"  },
];

/* ── Reusable password input ── */
function PwField({ label, value, show, error, onChange, onToggle }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
        {label}
      </label>
      <div className="relative">
        <input
          type={show ? "text" : "password"}
          value={value}
          placeholder="••••••••"
          onChange={(e) => onChange(e.target.value)}
          className={`w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 pr-10 text-sm outline-none transition-all
            ${error
              ? "border-red-300 focus:ring-2 focus:ring-red-100"
              : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            }`}
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          {show ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      </div>
      {error && (
        <p className="flex items-center gap-1 text-xs text-red-500">
          <AlertCircle size={12} /> {error}
        </p>
      )}
    </div>
  );
}

export default function ExpertSettings() {
  const storedUser = getStoredUser();

  /* ── Profile state ── */
  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    qualification: "",
    experience: "",
    bio: "",
    avatar: null,
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved]  = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fileRef = useRef();

  // Fetch expert data on component mount
  useEffect(() => {
    const fetchExpertData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Validate session first
        await validateExpertSession();
        
        // Get expert ID from stored user
        const user = getStoredUser();
        if (!user || !user.id) {
          throw new Error('Expert not found in session');
        }
        
        // Fetch expert profile from database
        const expertData = await getExpertProfile(user.id);
        
        // Update profile state with real data
        setProfile({
          name: expertData.name || "",
          phone: expertData.phone || "",
          email: expertData.email || "",
          location: expertData.location || "",
          qualification: expertData.qualification || expertData.qualifications?.[0] || "",
          experience: expertData.experience || "",
          bio: expertData.about || "",
          avatar: expertData.avatar || null,
        });
        
      } catch (err) {
        console.error('Error fetching expert data:', err);
        setError(err.message || 'Failed to load expert profile');
      } finally {
        setLoading(false);
      }
    };
    
    fetchExpertData();
  }, []);

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    try {
      setSaving(true);
      setError(null);
      
      const user = getStoredUser();
      if (!user || !user.id) {
        throw new Error('Expert not found in session');
      }
      
      // Upload avatar to server
      const avatarUrl = await uploadExpertAvatar(user.id, file);
      
      // Update profile state
      setProfile(p => ({ ...p, avatar: avatarUrl }));
      
      // Update localStorage
      const updatedUser = { ...user, avatar: avatarUrl };
      localStorage.setItem('kisansathiUser', JSON.stringify(updatedUser));
      
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
      
    } catch (err) {
      console.error('Error uploading avatar:', err);
      setError(err.message || 'Failed to upload avatar');
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError(null);
      
      const user = getStoredUser();
      if (!user || !user.id) {
        throw new Error('Expert not found in session');
      }
      
      // Prepare profile data for update
      const profileData = {
        name: profile.name,
        phone: profile.phone,
        email: profile.email,
        location: profile.location,
        qualification: profile.qualification,
        experience: profile.experience,
        about: profile.bio,
      };
      
      // Update profile in database
      const updatedData = await updateExpertProfile(user.id, profileData);
      
      // Update localStorage with new data
      const updatedUser = { ...user, ...profileData };
      localStorage.setItem('kisansathiUser', JSON.stringify(updatedUser));
      
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      
    } catch (err) {
      console.error('Error saving profile:', err);
      setError(err.message || 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  const avatarInitials = profile.name
    .split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

  /* ── Change Password state ── */
  const [pw, setPw]           = useState({ current: "", newPass: "", confirm: "" });
  const [showPw, setShowPw]   = useState({ current: false, newPass: false, confirm: false });
  const [pwErrors, setPwErrors] = useState({});
  const [pwLoading, setPwLoading] = useState(false);
  const [pwSuccess, setPwSuccess] = useState(false);

  const toggleShow = (field) =>
    setShowPw(prev => ({ ...prev, [field]: !prev[field] }));

  const validatePw = () => {
    const e = {};
    if (!pw.current)                    e.current = "Current password is required.";
    if (!pw.newPass)                    e.newPass  = "New password is required.";
    else if (pw.newPass.length < 8)     e.newPass  = "Must be at least 8 characters.";
    else if (!/[A-Z]/.test(pw.newPass)) e.newPass  = "Must include an uppercase letter.";
    else if (!/[0-9]/.test(pw.newPass)) e.newPass  = "Must include a number.";
    if (!pw.confirm)                    e.confirm  = "Please confirm your new password.";
    else if (pw.confirm !== pw.newPass) e.confirm  = "Passwords do not match.";
    return e;
  };

  const handlePwSubmit = async () => {
    const e = validatePw();
    if (Object.keys(e).length) { 
      setPwErrors(e); 
      return; 
    }
    
    try {
      setPwErrors({});
      setPwLoading(true);
      setError(null);
      
      const user = getStoredUser();
      if (!user || !user.id) {
        throw new Error('Expert not found in session');
      }
      
      // Change password in database
      await changeExpertPassword(user.id, {
        currentPassword: pw.current,
        newPassword: pw.newPass,
      });
      
      setPwSuccess(true);
      setPw({ current: "", newPass: "", confirm: "" });
      setTimeout(() => setPwSuccess(false), 3000);
      
    } catch (err) {
      console.error('Error changing password:', err);
      setPwErrors({ current: err.message || 'Failed to change password' });
    } finally {
      setPwLoading(false);
    }
  };

  const strength = getStrength(pw.newPass);
  const sm = strengthMeta[strength];

  return (
    <div className="min-h-screen bg-[#f0f7ff]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        .st-root { font-family: 'DM Sans', sans-serif; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeUp { animation: fadeUp 0.3s ease; }
      `}</style>

      <ExpertPageHeader
        title="Settings"
        description="Manage your profile and account security"
      />

      {/* Loading State */}
      {loading && (
        <div className="st-root p-6 flex justify-center items-center min-h-[400px]">
          <div className="flex flex-col items-center gap-4">
            <Loader2 size={32} className="animate-spin text-blue-600" />
            <p className="text-gray-600">Loading your profile...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="st-root p-6 max-w-3xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <AlertCircle size={20} className="text-red-600" />
              <div>
                <p className="font-semibold text-red-800">Error</p>
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      {!loading && !error && (
        <div className="st-root p-6 flex flex-col gap-5 max-w-3xl mx-auto">

          {/* ── Profile Information ── */}
          <div className="bg-white rounded-2xl border border-[#e9f7ef] overflow-hidden shadow-sm">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#e9f7ef]">
              <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                <User size={17} className="text-blue-600" />
              </div>
              <div>
                <p className="font-bold text-[#14532d] text-base"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  Profile Information
                </p>
                <p className="text-xs text-gray-400 mt-0.5">Update your personal details</p>
              </div>
            </div>

            <div className="p-5">
              {/* Avatar row */}
              <div className="flex items-center gap-5 pb-5 mb-5 border-b border-gray-100">
                <div className="relative w-20 h-20 flex-shrink-0">
                  {profile.avatar
                    ? <img src={profile.avatar} alt="avatar"
                        className="w-20 h-20 rounded-full object-cover border-[3px] border-blue-200" />
                    : <div className="w-20 h-20 rounded-full bg-blue-50 border-[3px] border-blue-200
                        flex items-center justify-center text-2xl font-bold text-blue-600"
                      style={{ fontFamily: "'Playfair Display', serif" }}>
                      {avatarInitials}
                    </div>
                  }
                  <button
                    onClick={() => fileRef.current.click()}
                    className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-blue-600 hover:bg-blue-700
                      border-2 border-white flex items-center justify-center text-white
                      transition-all hover:scale-110 shadow-md"
                  >
                    <Camera size={12} />
                  </button>
                  <input ref={fileRef} type="file" accept="image/*"
                    className="hidden" onChange={handleAvatarChange} />
                </div>
                <div>
                  <p className="font-bold text-[#14532d] text-lg"
                    style={{ fontFamily: "'Playfair Display', serif" }}>
                    {profile.name}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">👨‍🔬 Agricultural Expert</p>
                </div>
              </div>

              {/* Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    Full Name
                  </label>
                  <input
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm
                      outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                    value={profile.name}
                    onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm
                      outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                    value={profile.phone}
                    onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm
                      outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                    value={profile.email}
                    onChange={e => setProfile(p => ({ ...p, email: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    Location
                  </label>
                  <input
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm
                      outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                    value={profile.location}
                    onChange={e => setProfile(p => ({ ...p, location: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    Qualification
                  </label>
                  <input
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm
                      outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                    value={profile.qualification}
                    onChange={e => setProfile(p => ({ ...p, qualification: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm
                      outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                    value={profile.experience}
                    onChange={e => setProfile(p => ({ ...p, experience: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    Professional Bio
                  </label>
                  <textarea
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm
                      outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all
                      resize-vertical min-h-[80px]"
                    value={profile.bio}
                    onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))}
                  />
                </div>
              </div>

              <button
                onClick={handleSave}
                disabled={saving}
                className="mt-5 w-full py-3 rounded-xl text-sm font-semibold text-white flex items-center
                  justify-center gap-2 transition-all hover:-translate-y-0.5 disabled:opacity-70
                  disabled:cursor-not-allowed disabled:hover:translate-y-0"
                style={{
                  background: "linear-gradient(135deg, #14532d, #3182ce)",
                  boxShadow: "0 4px 12px rgba(49,130,206,0.22)",
                }}
              >
                {saving
                  ? <><Loader2 size={16} className="animate-spin" /> Saving changes...</>
                  : <><Save size={16} /> Save Changes</>
                }
              </button>
            </div>
          </div>

          {/* ── Change Password ── */}
          <div className="bg-white rounded-2xl border border-[#e9f7ef] overflow-hidden shadow-sm">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#e9f7ef]">
              <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center flex-shrink-0">
                <KeyRound size={17} className="text-orange-600" />
              </div>
              <div>
                <p className="font-bold text-[#14532d] text-base"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  Change Password
                </p>
                <p className="text-xs text-gray-400 mt-0.5">Keep your account secure</p>
              </div>
            </div>

            <div className="p-5 flex flex-col gap-4">

              {/* Success banner */}
              {pwSuccess && (
                <div className="animate-fadeUp flex items-center gap-2.5 bg-green-50 border border-green-200
                  rounded-xl px-4 py-3 text-sm text-green-700 font-medium">
                  <ShieldCheck size={16} className="text-green-600 flex-shrink-0" />
                  Password updated successfully! Stay secure 🔒
                </div>
              )}

              <PwField
                label="Current Password"
                value={pw.current}
                show={showPw.current}
                error={pwErrors.current}
                onChange={v => setPw(p => ({ ...p, current: v }))}
                onToggle={() => toggleShow("current")}
              />

              <PwField
                label="New Password"
                value={pw.newPass}
                show={showPw.newPass}
                error={pwErrors.newPass}
                onChange={v => setPw(p => ({ ...p, newPass: v }))}
                onToggle={() => toggleShow("newPass")}
              />

              {/* Strength bar */}
              {pw.newPass && (
                <div className="-mt-2">
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-500 ${sm?.bar} ${sm?.color}`} />
                  </div>
                  <p className={`text-xs font-semibold mt-1 ${sm?.text}`}>{sm?.label} password</p>
                </div>
              )}

              <PwField
                label="Confirm New Password"
                value={pw.confirm}
                show={showPw.confirm}
                error={pwErrors.confirm}
                onChange={v => setPw(p => ({ ...p, confirm: v }))}
                onToggle={() => toggleShow("confirm")}
              />

              {/* Hint box */}
              <div className="rounded-xl bg-blue-50 border border-blue-100 px-4 py-3 text-xs text-blue-700 leading-relaxed">
                Password must be at least <strong>8 characters</strong>, contain an{" "}
                <strong>uppercase letter</strong> and a <strong>number</strong>.
              </div>

              <button
                onClick={handlePwSubmit}
                disabled={pwLoading}
                className="w-full py-3 rounded-xl text-sm font-semibold text-white flex items-center
                  justify-center gap-2 transition-all hover:-translate-y-0.5 disabled:opacity-60
                  disabled:cursor-not-allowed disabled:hover:translate-y-0"
                style={{
                  background: pwLoading ? "#9ca3af" : "linear-gradient(135deg, #92400e, #d97706)",
                  boxShadow: pwLoading ? "none" : "0 4px 12px rgba(146,64,14,0.25)",
                }}
              >
                {pwLoading
                  ? <><Loader2 size={16} className="animate-spin" /> Updating password...</>
                  : <><KeyRound size={16} /> Update Password</>
                }
              </button>
            </div>
          </div>

        </div>
      )}

      {/* Toast */}
      {saved && (
        <div className="animate-fadeUp fixed bottom-7 right-7 z-50 flex items-center gap-2
          bg-[#14532d] text-white rounded-xl px-4 py-3 text-sm font-semibold shadow-xl">
          <Check size={15} /> Profile saved successfully!
        </div>
      )}
    </div>
  );
}