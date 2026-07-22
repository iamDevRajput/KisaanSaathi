import { useState, useRef } from "react";
import {
  Settings2, User, Shield, Users, Microscope,
  Bell, Globe, BarChart3, Camera, Eye, EyeOff,
  Check, Download, Sun, Moon, Lock, Smartphone,
  AlertCircle, Save, RefreshCw, LogOut, Upload,
  FileText, Database, Zap, Mail, MessageSquare,
  UserCheck, Languages, KeyRound, ShieldCheck,
  Activity, Loader2, ChevronRight,
} from "lucide-react";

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
  { label: "Weak",   bar: "25%",  color: "#ef4444" },
  { label: "Fair",   bar: "50%",  color: "#f59e0b" },
  { label: "Good",   bar: "75%",  color: "#3b82f6" },
  { label: "Strong", bar: "100%", color: "#7c3aed" },
];

/* ── Reusable components ── */
function Card({ icon: Icon, title, subtitle, iconBg = "#f3e8ff", iconColor = "#7c3aed", children }) {
  return (
    <div style={{
      background: "#fff", borderRadius: 20,
      border: "1.5px solid #e9d5ff",
      boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
      overflow: "hidden",
    }}>
      <div style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "16px 22px", borderBottom: "1.5px solid #f3f4f6",
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: 12, background: iconBg,
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          <Icon size={18} color={iconColor} />
        </div>
        <div>
          <div style={{ fontSize: "1rem", fontWeight: 800, color: "#581c87", fontFamily: "'Playfair Display', serif" }}>{title}</div>
          {subtitle && <div style={{ fontSize: "0.72rem", color: "#9ca3af", marginTop: 1 }}>{subtitle}</div>}
        </div>
      </div>
      <div style={{ padding: "22px" }}>{children}</div>
    </div>
  );
}

function FieldRow({ label, hint, right }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "14px 0", borderBottom: "1px solid #f3f4f6", gap: 16, flexWrap: "wrap",
    }}>
      <div>
        <div style={{ fontSize: "0.84rem", fontWeight: 700, color: "#1f2937" }}>{label}</div>
        {hint && <div style={{ fontSize: "0.71rem", color: "#9ca3af", marginTop: 2 }}>{hint}</div>}
      </div>
      <div style={{ flexShrink: 0 }}>{right}</div>
    </div>
  );
}

function Toggle({ value, onChange, disabled }) {
  return (
    <button
      onClick={() => !disabled && onChange(!value)}
      style={{
        width: 46, height: 26, borderRadius: 13,
        background: value ? "#7c3aed" : "#d1d5db",
        border: "none", cursor: disabled ? "not-allowed" : "pointer",
        position: "relative", transition: "background 0.2s",
        opacity: disabled ? 0.45 : 1,
      }}
    >
      <div style={{
        width: 20, height: 20, borderRadius: "50%", background: "#fff",
        position: "absolute", top: 3, left: value ? 23 : 3,
        transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
      }} />
    </button>
  );
}

function Input({ value, onChange, placeholder, type = "text", icon: Icon, rightBtn }) {
  const base = {
    width: "100%", boxSizing: "border-box",
    padding: Icon ? "10px 12px 10px 36px" : "10px 14px",
    paddingRight: rightBtn ? 36 : 14,
    border: "1.5px solid #e5e7eb", borderRadius: 12,
    fontSize: "0.84rem", color: "#1f2937", outline: "none",
    background: "#f9fafb", fontFamily: "'DM Sans', sans-serif",
    transition: "border-color 0.15s",
  };
  return (
    <div style={{ position: "relative" }}>
      {Icon && <Icon size={14} color="#9ca3af" style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)" }} />}
      <input type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder} style={base}
        onFocus={e => e.target.style.borderColor = "#7c3aed"}
        onBlur={e => e.target.style.borderColor = "#e5e7eb"}
      />
      {rightBtn && <div style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)" }}>{rightBtn}</div>}
    </div>
  );
}

function SelectField({ value, onChange, options }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)} style={{
      padding: "10px 32px 10px 14px", border: "1.5px solid #e5e7eb",
      borderRadius: 12, fontSize: "0.84rem", color: "#1f2937", outline: "none",
      fontFamily: "'DM Sans', sans-serif", background: "#f9fafb", cursor: "pointer",
      appearance: "none",
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
      backgroundRepeat: "no-repeat", backgroundPosition: "right 10px center", minWidth: 170,
    }}>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

function Btn({ children, color = "#7c3aed", bg = "#f3e8ff", border, icon: Icon, onClick, danger }) {
  return (
    <button onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "9px 18px", borderRadius: 11,
      border: border || (danger ? "1.5px solid #fecaca" : "none"),
      background: bg, color, cursor: "pointer",
      fontSize: "0.8rem", fontWeight: 700,
      fontFamily: "'DM Sans', sans-serif", transition: "opacity .15s, transform .1s",
    }}
      onMouseEnter={e => { e.currentTarget.style.opacity = "0.82"; e.currentTarget.style.transform = "scale(0.97)"; }}
      onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "scale(1)"; }}
    >
      {Icon && <Icon size={13} />}{children}
    </button>
  );
}

function NumberStepper({ value, onChange, min = 1, max = 50 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", border: "1.5px solid #e5e7eb", borderRadius: 11, overflow: "hidden" }}>
      <button onClick={() => onChange(Math.max(min, value - 1))}
        style={{ width: 32, height: 36, background: "#f9fafb", border: "none", cursor: "pointer", fontSize: "1.1rem", color: "#374151", fontWeight: 700 }}>−</button>
      <span style={{ width: 46, textAlign: "center", fontSize: "0.88rem", fontWeight: 700, color: "#111827" }}>{value}</span>
      <button onClick={() => onChange(Math.min(max, value + 1))}
        style={{ width: 32, height: 36, background: "#f9fafb", border: "none", cursor: "pointer", fontSize: "1.1rem", color: "#374151", fontWeight: 700 }}>+</button>
    </div>
  );
}

const NAV_TABS = [
  { key: "profile",       label: "Profile",        icon: User },
  { key: "security",      label: "Security",       icon: Shield },
  { key: "users",         label: "User Mgmt",      icon: Users },
  { key: "experts",       label: "Expert Rules",   icon: Microscope },
  { key: "notifications", label: "Notifications",  icon: Bell },
  { key: "system",        label: "System",         icon: Globe },
  { key: "data",          label: "Data & Reports", icon: BarChart3 },
];

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef();

  /* Profile */
  const [adminName, setAdminName] = useState("Console Manager");
  const [adminEmail, setAdminEmail] = useState("console@kisansathi.com");
  const [adminPhone, setAdminPhone] = useState("+91 98765 43210");
  const [avatar, setAvatar] = useState(null);
  const adminRole = "Console Manager";

  /* Security */
  const [showPw, setShowPw] = useState(false);
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [pwErrors, setPwErrors] = useState({});
  const [pwLoading, setPwLoading] = useState(false);
  const [pwSuccess, setPwSuccess] = useState(false);
  const [twoFA, setTwoFA] = useState(false);
  const [loginAlerts, setLoginAlerts] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState("30");

  /* Users */
  const [allowFarmerReg, setAllowFarmerReg] = useState(true);
  const [autoApproveFarmer, setAutoApproveFarmer] = useState(true);
  const [minAgeReq, setMinAgeReq] = useState(false);
  const [kycRequired, setKycRequired] = useState(false);
  const [allowExpertReg, setAllowExpertReg] = useState(true);
  const [requireExpertVerif, setRequireExpertVerif] = useState(true);

  /* Experts */
  const [maxQueriesPerExpert, setMaxQueriesPerExpert] = useState(10);
  const [autoAssign, setAutoAssign] = useState(true);
  const [responseDeadline, setResponseDeadline] = useState("24");
  const [escalateAfter, setEscalateAfter] = useState(3);
  const [expertAvailability, setExpertAvailability] = useState(true);
  const [allowExpertReject, setAllowExpertReject] = useState(true);

  /* Notifications */
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [systemAlerts, setSystemAlerts] = useState(true);
  const [farmerAlerts, setFarmerAlerts] = useState(true);
  const [expertInactivity, setExpertInactivity] = useState(true);
  const [newRegistrations, setNewRegistrations] = useState(false);
  const [dailyDigest, setDailyDigest] = useState(true);
  const [notifEmail, setNotifEmail] = useState("console@kisansathi.com");

  /* System */
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("en");
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");

  const strength = getStrength(newPw);
  const sm = strengthMeta[strength];

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setAvatar(ev.target.result);
    reader.readAsDataURL(file);
  };

  const triggerSave = () => {
    setSaving(true);
    setTimeout(() => { setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2500); }, 1100);
  };

  const validatePassword = () => {
    const errors = {};
    if (!currentPw) errors.current = "Current password is required.";
    if (!newPw) errors.newPw = "New password is required.";
    else if (newPw.length < 8) errors.newPw = "Must be at least 8 characters.";
    else if (!/[A-Z]/.test(newPw)) errors.newPw = "Must include an uppercase letter.";
    else if (!/[0-9]/.test(newPw)) errors.newPw = "Must include a number.";
    if (!confirmPw) errors.confirm = "Please confirm your new password.";
    else if (confirmPw !== newPw) errors.confirm = "Passwords do not match.";
    return errors;
  };

  const handleChangePw = () => {
    const errors = validatePassword();
    setPwErrors(errors);
    if (Object.keys(errors).length) return;

    setPwLoading(true);
    setTimeout(() => {
      setPwLoading(false); setPwSuccess(true);
      setCurrentPw(""); setNewPw(""); setConfirmPw("");
      setTimeout(() => setPwSuccess(false), 3000);
    }, 1300);
  };

  const renderTab = () => {
    switch (activeTab) {

      case "profile": return (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card icon={User} title="Console Profile" subtitle="Update your personal information">
            {/* Avatar */}
            <div style={{ display: "flex", alignItems: "center", gap: 18, paddingBottom: 18, borderBottom: "1px solid #f3f4f6", marginBottom: 4 }}>
              <div style={{ position: "relative" }}>
                {avatar ? (
                  <img src={avatar} alt="avatar" style={{
                    width: 76, height: 76, borderRadius: "50%",
                    objectFit: "cover", border: "3px solid #bbf7d0",
                  }} />
                ) : (
                  <div style={{
                    width: 76, height: 76, borderRadius: "50%",
                    background: "#f3e8ff", color: "#7c3aed",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.5rem", fontWeight: 800, fontFamily: "'Playfair Display', serif",
                    border: "3px solid #d8b4fe",
                  }}>
                    {adminName.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase()}
                  </div>
                )}
                <button onClick={() => fileRef.current?.click()} style={{
                  position: "absolute", bottom: 0, right: 0,
                  width: 26, height: 26, borderRadius: "50%",
                  background: "#7c3aed", border: "2.5px solid #fff",
                  display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
                }}>
                  <Camera size={12} color="#fff" />
                </button>
                <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleAvatarChange} />
              </div>
              <div>
                <div style={{ fontSize: "1rem", fontWeight: 800, color: "#581c87", fontFamily: "'Playfair Display', serif" }}>{adminName}</div>
                <div style={{ fontSize: "0.75rem", color: "#9ca3af", margin: "4px 0 10px" }}>{adminRole} · KisanSathi Platform</div>
                <Btn icon={Upload} onClick={() => fileRef.current?.click()}>Upload Photo</Btn>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 8 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={{ fontSize: "0.71rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em" }}>Full Name</label>
                <Input value={adminName} onChange={setAdminName} placeholder="Console Name" icon={User} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={{ fontSize: "0.71rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em" }}>Email Address</label>
                <Input value={adminEmail} onChange={setAdminEmail} placeholder="console@kisansathi.com" type="email" icon={Mail} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={{ fontSize: "0.71rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em" }}>Phone Number</label>
                <Input value={adminPhone} onChange={setAdminPhone} placeholder="+91 XXXXX XXXXX" icon={Smartphone} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={{ fontSize: "0.71rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em" }}>Role</label>
                <div style={{ padding: "10px 14px", background: "#f3e8ff", borderRadius: 12, border: "1.5px solid #d8b4fe", fontSize: "0.84rem", fontWeight: 700, color: "#7c3aed" }}>{adminRole}</div>
              </div>
            </div>
            <button onClick={triggerSave} disabled={saving} style={{
              marginTop: 18, width: "100%", padding: "12px", borderRadius: 12,
              background: "linear-gradient(135deg, #581c87, #7c3aed)",
              color: "#fff", border: "none", cursor: "pointer",
              fontSize: "0.88rem", fontWeight: 700, fontFamily: "'DM Sans', sans-serif",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              boxShadow: "0 4px 14px rgba(124,58,237,0.25)",
              opacity: saving ? 0.7 : 1,
            }}>
              {saving ? <><Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} />Saving...</> : <><Save size={15} />Save Profile</>}
            </button>
          </Card>
        </div>
      );

      case "security": return (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card icon={Lock} title="Change Password" subtitle="Use a strong password with letters, numbers & symbols" iconBg="#fef2f2" iconColor="#dc2626">
            {pwSuccess && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#f3e8ff", border: "1px solid #d8b4fe", borderRadius: 12, padding: "12px 16px", marginBottom: 16, fontSize: "0.84rem", fontWeight: 600, color: "#7c3aed" }}>
                <ShieldCheck size={16} color="#7c3aed" /> Password updated successfully!
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={{ fontSize: "0.71rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em" }}>Current Password</label>
                <Input value={currentPw} onChange={setCurrentPw} placeholder="••••••••" type={showPw ? "text" : "password"} icon={KeyRound}
                  rightBtn={<button onClick={() => setShowPw(v => !v)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex" }}>{showPw ? <EyeOff size={14} color="#9ca3af" /> : <Eye size={14} color="#9ca3af" />}</button>}
                />
                {pwErrors.current && (
                  <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#dc2626", fontSize: "0.75rem" }}>
                    <AlertCircle size={12} /> {pwErrors.current}
                  </div>
                )}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={{ fontSize: "0.71rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em" }}>New Password</label>
                <Input value={newPw} onChange={setNewPw} placeholder="Min 8 characters" type={showPw ? "text" : "password"} icon={Lock} />
                {pwErrors.newPw && (
                  <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#dc2626", fontSize: "0.75rem" }}>
                    <AlertCircle size={12} /> {pwErrors.newPw}
                  </div>
                )}
                {newPw && sm && (
                  <div>
                    <div style={{ height: 5, background: "#f3f4f6", borderRadius: 10, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: sm.bar, background: sm.color, borderRadius: 10, transition: "width 0.4s" }} />
                    </div>
                    <span style={{ fontSize: "0.72rem", fontWeight: 700, color: sm.color, marginTop: 4, display: "block" }}>{sm.label} password</span>
                  </div>
                )}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={{ fontSize: "0.71rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em" }}>Confirm Password</label>
                <Input value={confirmPw} onChange={setConfirmPw} placeholder="Repeat new password" type={showPw ? "text" : "password"} icon={Lock} />
                {pwErrors.confirm && (
                  <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#dc2626", fontSize: "0.75rem" }}>
                    <AlertCircle size={12} /> {pwErrors.confirm}
                  </div>
                )}
                {newPw && confirmPw && newPw !== confirmPw && !pwErrors.confirm && (
                  <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#dc2626", fontSize: "0.75rem" }}>
                    <AlertCircle size={12} /> Passwords do not match
                  </div>
                )}
              </div>
            </div>
            <button onClick={handleChangePw} disabled={pwLoading} style={{
              marginTop: 16, width: "100%", padding: "12px", borderRadius: 12,
              background: pwLoading ? "#9ca3af" : "linear-gradient(135deg, #7f1d1d, #dc2626)",
              color: "#fff", border: "none", cursor: "pointer",
              fontSize: "0.88rem", fontWeight: 700, fontFamily: "'DM Sans', sans-serif",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              boxShadow: pwLoading ? "none" : "0 4px 14px rgba(220,38,38,0.25)",
            }}>
              {pwLoading ? <><Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} />Updating...</> : <><Lock size={15} />Update Password</>}
            </button>
          </Card>

          <Card icon={ShieldCheck} title="Security & Access" subtitle="Manage authentication and login settings" iconBg="#fffbeb" iconColor="#d97706">
            <FieldRow label="Two-Factor Authentication" hint="Get OTP via SMS on login"
              right={<div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Toggle value={twoFA} onChange={setTwoFA} />
                <span style={{ fontSize: "0.75rem", color: twoFA ? "#7c3aed" : "#9ca3af", fontWeight: 600 }}>{twoFA ? "Enabled" : "Disabled"}</span>
              </div>}
            />
            <FieldRow label="Login Alerts" hint="Get notified of new logins via email" right={<Toggle value={loginAlerts} onChange={setLoginAlerts} />} />
            <FieldRow label="Session Timeout" hint="Auto logout after inactivity"
              right={<SelectField value={sessionTimeout} onChange={setSessionTimeout} options={[
                { value: "15", label: "15 minutes" }, { value: "30", label: "30 minutes" },
                { value: "60", label: "1 hour" }, { value: "120", label: "2 hours" }, { value: "never", label: "Never" },
              ]} />}
            />
            <FieldRow label="Active Sessions" hint="Manage devices logged in"
              right={<Btn icon={Activity} bg="#eff6ff" color="#2563eb" border="1.5px solid #bfdbfe">View Sessions</Btn>}
            />
            <FieldRow label="Sign Out All Devices" hint="This will log you out immediately"
              right={<Btn icon={LogOut} bg="#fef2f2" color="#dc2626" border="1.5px solid #fecaca">Sign Out All</Btn>}
            />
          </Card>
        </div>
      );

      case "users": return (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card icon={Users} title="Farmer Registration" subtitle="Control how farmers join the platform">
            <FieldRow label="Allow Farmer Registration" hint="New farmers can sign up" right={<Toggle value={allowFarmerReg} onChange={setAllowFarmerReg} />} />
            <FieldRow label="Auto-Approve Farmers" hint="Skip manual review for farmers" right={<Toggle value={autoApproveFarmer} onChange={setAutoApproveFarmer} disabled={!allowFarmerReg} />} />
            <FieldRow label="Minimum Age Requirement" hint="Farmers must be 18+ to register" right={<Toggle value={minAgeReq} onChange={setMinAgeReq} />} />
            <FieldRow label="KYC Verification Required" hint="Aadhaar/ID verification before access" right={<Toggle value={kycRequired} onChange={setKycRequired} />} />
          </Card>
          <Card icon={UserCheck} title="Expert Registration" subtitle="Control how experts apply and get approved" iconBg="#fffbeb" iconColor="#d97706">
            <FieldRow label="Allow Expert Applications" hint="New experts can apply to join" right={<Toggle value={allowExpertReg} onChange={setAllowExpertReg} />} />
            <FieldRow label="Require Expert Verification" hint="Manual approval before experts go live" right={<Toggle value={requireExpertVerif} onChange={setRequireExpertVerif} />} />
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
              <button onClick={triggerSave} style={{
                padding: "10px 22px", borderRadius: 11, border: "none",
                background: "linear-gradient(135deg, #581c87, #7c3aed)", color: "#fff",
                fontWeight: 700, fontSize: "0.84rem", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                display: "flex", alignItems: "center", gap: 7,
              }}><Save size={14} />Save Settings</button>
            </div>
          </Card>
        </div>
      );

      case "experts": return (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card icon={Microscope} title="Query Management" subtitle="Define how farmer queries are handled by experts" iconBg="#ede9fe" iconColor="#7c3aed">
            <FieldRow label="Max Queries per Expert" hint="Hard limit on active cases per expert" right={<NumberStepper value={maxQueriesPerExpert} onChange={setMaxQueriesPerExpert} />} />
            <FieldRow label="Auto-Assign Queries" hint="Automatically route new queries to available experts" right={<Toggle value={autoAssign} onChange={setAutoAssign} />} />
            <FieldRow label="Response Deadline" hint="Time limit for expert to respond"
              right={<SelectField value={responseDeadline} onChange={setResponseDeadline} options={[
                { value: "6", label: "6 hours" }, { value: "12", label: "12 hours" },
                { value: "24", label: "24 hours" }, { value: "48", label: "48 hours" },
              ]} />}
            />
            <FieldRow label="Escalate After (days)" hint="Auto-escalate unanswered queries" right={<NumberStepper value={escalateAfter} onChange={setEscalateAfter} min={1} max={7} />} />
          </Card>
          <Card icon={Zap} title="Expert Behaviour" subtitle="Control expert availability and permissions" iconBg="#cffafe" iconColor="#0891b2">
            <FieldRow label="Expert Availability Toggle" hint="Allow experts to mark themselves unavailable" right={<Toggle value={expertAvailability} onChange={setExpertAvailability} />} />
            <FieldRow label="Allow Experts to Reject Queries" hint="Experts can decline assigned queries" right={<Toggle value={allowExpertReject} onChange={setAllowExpertReject} />} />
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
              <button onClick={triggerSave} style={{
                padding: "10px 22px", borderRadius: 11, border: "none",
                background: "linear-gradient(135deg, #581c87, #7c3aed)", color: "#fff",
                fontWeight: 700, fontSize: "0.84rem", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                display: "flex", alignItems: "center", gap: 7,
              }}><Save size={14} />Save Rules</button>
            </div>
          </Card>
        </div>
      );

      case "notifications": return (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card icon={Bell} title="Notification Preferences" subtitle="Choose which alerts you receive">
            <FieldRow label="Email Notifications" hint="Receive alerts at your registered email" right={<Toggle value={emailNotifs} onChange={setEmailNotifs} />} />
            <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "14px 0", borderBottom: "1px solid #f3f4f6" }}>
              <label style={{ fontSize: "0.71rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em" }}>Notification Email</label>
              <Input value={notifEmail} onChange={setNotifEmail} placeholder="email@kisansathi.com" icon={Mail} />
            </div>
            <FieldRow label="Daily Digest" hint="Get a summary email every morning at 8 AM" right={<Toggle value={dailyDigest} onChange={setDailyDigest} />} />
          </Card>
          <Card icon={AlertCircle} title="Alert Types" subtitle="Fine-tune which events trigger notifications" iconBg="#fef2f2" iconColor="#dc2626">
            {[
              { label: "🌾 New Farmer Query", hint: "Alert on each new crop query", val: farmerAlerts, set: setFarmerAlerts },
              { label: "📊 System Alerts", hint: "High backlog or system errors", val: systemAlerts, set: setSystemAlerts },
              { label: "⚠️ Expert Inactivity", hint: "Notify when expert is inactive 2+ days", val: expertInactivity, set: setExpertInactivity },
              { label: "🆕 New Registrations", hint: "New farmer or expert sign-ups", val: newRegistrations, set: setNewRegistrations },
            ].map(({ label, hint, val, set }) => (
              <FieldRow key={label} label={label} hint={hint} right={<Toggle value={val} onChange={set} />} />
            ))}
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
              <button onClick={triggerSave} style={{
                padding: "10px 22px", borderRadius: 11, border: "none",
                background: "linear-gradient(135deg, #581c87, #7c3aed)", color: "#fff",
                fontWeight: 700, fontSize: "0.84rem", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                display: "flex", alignItems: "center", gap: 7,
              }}><Save size={14} />Save Preferences</button>
            </div>
          </Card>
        </div>
      );

      case "system": return (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card icon={Globe} title="Platform Configuration" subtitle="Language, appearance and regional settings" iconBg="#ede9fe" iconColor="#7c3aed">
            <FieldRow label="Language" hint="Interface language"
              right={<SelectField value={language} onChange={setLanguage} options={[
                { value: "en", label: "🇬🇧 English" }, { value: "hi", label: "🇮🇳 Hindi (soon)" }, { value: "mr", label: "🇮🇳 Marathi (soon)" },
              ]} />}
            />
            <FieldRow label="Theme" hint="Light or dark console interface"
              right={<div style={{ display: "flex", gap: 8 }}>
                {[{ val: "light", label: "Light", icon: Sun }, { val: "dark", label: "Dark", icon: Moon }].map(({ val, label, icon: Icon }) => (
                  <button key={val} onClick={() => setTheme(val)} style={{
                    display: "inline-flex", alignItems: "center", gap: 5, padding: "8px 14px", borderRadius: 10,
                    border: `1.5px solid ${theme === val ? "#7c3aed" : "#e5e7eb"}`,
                    background: theme === val ? "#f3e8ff" : "#fff",
                    color: theme === val ? "#7c3aed" : "#6b7280",
                    cursor: "pointer", fontSize: "0.8rem", fontWeight: 700,
                    fontFamily: "'DM Sans', sans-serif",
                  }}><Icon size={13} />{label}</button>
                ))}
              </div>}
            />
            <FieldRow label="Timezone" hint="All timestamps shown in this timezone"
              right={<SelectField value={timezone} onChange={setTimezone} options={[
                { value: "Asia/Kolkata", label: "IST (UTC+5:30)" }, { value: "UTC", label: "UTC" },
              ]} />}
            />
            <FieldRow label="Date Format" hint="Display format for all dates"
              right={<SelectField value={dateFormat} onChange={setDateFormat} options={[
                { value: "DD/MM/YYYY", label: "DD/MM/YYYY" }, { value: "MM/DD/YYYY", label: "MM/DD/YYYY" }, { value: "YYYY-MM-DD", label: "YYYY-MM-DD" },
              ]} />}
            />
          </Card>
          <Card icon={AlertCircle} title="Maintenance" subtitle="Platform availability controls" iconBg="#fef2f2" iconColor="#dc2626">
            <FieldRow label="Maintenance Mode" hint="Platform shows a maintenance page to all users"
              right={<div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Toggle value={maintenanceMode} onChange={setMaintenanceMode} />
                {maintenanceMode && <span style={{ padding: "3px 10px", borderRadius: 7, background: "#fef2f2", color: "#dc2626", fontSize: "0.7rem", fontWeight: 700, border: "1px solid #fecaca" }}>⚠️ Platform DOWN</span>}
              </div>}
            />
            <FieldRow label="Clear Cache" hint="Force refresh all cached data"
              right={<Btn icon={RefreshCw} bg="#fffbeb" color="#d97706" border="1.5px solid #fde68a">Clear Cache</Btn>}
            />
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
              <button onClick={triggerSave} style={{
                padding: "10px 22px", borderRadius: 11, border: "none",
                background: "linear-gradient(135deg, #581c87, #7c3aed)", color: "#fff",
                fontWeight: 700, fontSize: "0.84rem", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                display: "flex", alignItems: "center", gap: 7,
              }}><Save size={14} />Save Config</button>
            </div>
          </Card>
        </div>
      );

      case "data": return (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card icon={Download} title="Export Data" subtitle="Download platform data for analysis or backup">
            {[
              { label: "All Farmer Data", hint: "Names, locations, queries — CSV", icon: Users, color: "#7c3aed", bg: "#f3e8ff" },
              { label: "All Expert Data", hint: "Profiles, ratings, case count", icon: Microscope, color: "#7c3aed", bg: "#ede9fe" },
              { label: "Query Reports", hint: "All queries with status & response", icon: MessageSquare, color: "#0891b2", bg: "#ecfeff" },
              { label: "Complaint Log", hint: "All complaints and resolutions", icon: AlertCircle, color: "#dc2626", bg: "#fef2f2" },
              { label: "Full System Backup", hint: "Complete data dump — Excel format", icon: Database, color: "#d97706", bg: "#fffbeb" },
            ].map(({ label, hint, icon: Icon, color, bg }) => (
              <FieldRow key={label} label={label} hint={hint} right={<Btn icon={Download} bg={bg} color={color} border={`1.5px solid ${bg}`}>Download CSV</Btn>} />
            ))}
          </Card>
          <Card icon={BarChart3} title="Analytics Control" subtitle="Manage what data is tracked and for how long" iconBg="#fffbeb" iconColor="#d97706">
            <FieldRow label="Data Retention Period" hint="How long to keep logs and analytics"
              right={<SelectField value="90" onChange={() => {}} options={[
                { value: "30", label: "30 days" }, { value: "90", label: "90 days" },
                { value: "180", label: "6 months" }, { value: "365", label: "1 year" },
              ]} />}
            />
            <FieldRow label="Usage Analytics" hint="Track console usage for improvements" right={<Toggle value={true} onChange={() => {}} />} />
            <FieldRow label="Generate Monthly Report" hint="Get auto-generated PDF every 1st of month" right={<Toggle value={true} onChange={() => {}} />} />
            <div style={{ marginTop: 16, padding: "14px 16px", background: "#f0fdf4", borderRadius: 12, border: "1px solid #bbf7d0" }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#14532d", marginBottom: 4 }}>📊 Last Report Generated</div>
              <div style={{ fontSize: "0.75rem", color: "#6b7280", marginBottom: 10 }}>April 1, 2026 · 847 farmers · 12 experts · 2,341 queries resolved</div>
              <Btn icon={FileText} bg="#fff" color="#16a34a" border="1.5px solid #bbf7d0">View Report</Btn>
            </div>
          </Card>
        </div>
      );

      default: return null;
    }
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", background: "#f7fdf9" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        .admin-nav-btn {
          display:flex; align-items:center; gap:9px; width:100%; padding:11px 16px;
          border-radius:10px; border:none; background:transparent; cursor:pointer;
          font-size:0.83rem; font-weight:600; color:#6b7280;
          font-family:'DM Sans',sans-serif; transition:all .15s; text-align:left;
        }
        .admin-nav-btn:hover { background:#f3e8ff; color:#7c3aed; }
        .admin-nav-btn.active { background:#f3e8ff; color:#7c3aed; font-weight:800; }
      `}</style>

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #581c87 0%, #7c3aed 60%, #8b5cf6 100%)",
        padding: "24px 28px 28px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Settings2 size={22} color="#86efac" />
          <div>
            <h1 style={{ margin: 0, fontSize: "1.5rem", fontWeight: 800, color: "#fff", fontFamily: "'Playfair Display', serif" }}>Console Settings</h1>
            <p style={{ margin: 0, color: "#c4b5fd", fontSize: "0.82rem" }}>Manage your Console profile, security, and platform configuration.</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ display: "flex", gap: 0, padding: "24px", alignItems: "flex-start" }}>
        {/* Sidebar */}
        <div style={{
          width: 210, flexShrink: 0, background: "#fff", borderRadius: 18,
          border: "1.5px solid #e9d5ff", boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
          padding: "12px 10px", position: "sticky", top: 24, marginRight: 20,
        }}>
          <div style={{ fontSize: "0.65rem", fontWeight: 700, color: "#9ca3af", letterSpacing: "0.08em", textTransform: "uppercase", padding: "4px 14px 8px" }}>Configuration</div>
          {NAV_TABS.map(({ key, label, icon: Icon }) => (
            <button key={key} className={`admin-nav-btn${activeTab === key ? " active" : ""}`} onClick={() => setActiveTab(key)}>
              <Icon size={15} color={activeTab === key ? "#7c3aed" : "#9ca3af"} style={{ flexShrink: 0 }} />
              {label}
              {activeTab === key && <ChevronRight size={13} style={{ marginLeft: "auto", color: "#7c3aed" }} />}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>{renderTab()}</div>
      </div>

      {/* Toast */}
      {saved && (
        <div style={{
          position: "fixed", bottom: 28, right: 28, zIndex: 100,
          background: "#14532d", color: "#fff", borderRadius: 14,
          padding: "14px 20px", display: "flex", alignItems: "center", gap: 8,
          fontSize: "0.84rem", fontWeight: 700,
          boxShadow: "0 10px 40px rgba(0,0,0,0.18)", animation: "fadeUp 0.3s ease",
          fontFamily: "'DM Sans', sans-serif",
        }}>
          <Check size={15} color="#86efac" /> Settings saved successfully!
        </div>
      )}
    </div>
  );
}