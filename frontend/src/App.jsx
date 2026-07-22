import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

// ── Public Pages ──────────────────────────────────────
import Mainpage  from "./Pages/Mainpage/Mainpage";
import Aboutus   from "./Pages/Aboutus/Aboutus";
import Auth      from "./Pages/Auth/Auth";
import Contactus from "./Pages/Contactus/Contactus";
import Solutions from "./Pages/Solutions/Solutions";
import Blogs     from "./Pages/Blogs/Blogs";

// ── Console Dashboard ─────────────────────────────────
import Admindash          from "./Pages/Admindash/Admindash";
import AdminOverview      from "./Components/Admindashboard/AdminOverview";
import ManageUsers        from "./Components/Admindashboard/ManageUsers";
import ManageExperts      from "./Components/Admindashboard/ManageExperts";
import AdminNotifications from "./Components/Admindashboard/Notificatios";   // typo kept as-is
import AdminSettings      from "./Components/Admindashboard/AdminSetting";   // typo kept as-is

// ── Farmer Dashboard ──────────────────────────────────
import FarmerDashboardLayout from "./Pages/Farmerdash/Farmerdash";
import FarmerOverview        from "./Components/Farmerdashboard/Overview";
import AIAssistant            from "./Components/Farmerdashboard/AIAssistant";
import CropRecommendation    from "./Components/Farmerdashboard/CropRecommendation";
import ExpertHelp            from "./Components/Farmerdashboard/ExpertHelp";
import PestDetection         from "./Components/Farmerdashboard/PestDetection";
import Weather               from "./Components/Farmerdashboard/Weather";
import FarmerNotifications   from "./Components/Farmerdashboard/Notifications";
import FarmerSettings        from "./Components/Farmerdashboard/Settings";
import GovtSchemes           from "./Components/Farmerdashboard/GovtSchemes";

// ── Expert Connect ────────────────────────────────────
import ExpertList            from "./Components/ExpertConnect/ExpertList";
import ExpertProfilePage     from "./Components/ExpertConnect/ExpertProfile";
import ExpertBooking         from "./Components/ExpertConnect/ExpertBooking";
import JitsiCall             from "./Components/ExpertConnect/JitsiCall";

// ── Expert Dashboard ──────────────────────────────────
import ExpertDashboardLayout from "./Pages/Expertdash/Expertdash";
import ExpertOverview        from "./Components/Expertdashboard/Overview";
import CaseHistory           from "./Components/Expertdashboard/CaseHistory";
import PendingQueries        from "./Components/Expertdashboard/PendingQueries";
import RespondtoFarmers      from "./Components/Expertdashboard/RespondtoFarmers";
import ExpertNotification    from "./Components/Expertdashboard/Notification";
import ExpertSetting         from "./Components/Expertdashboard/Setting";

function parseStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

function ProtectedRoute({ children, storageKey, allowedRoles, redirectTo = "/auth" }) {
  const location = useLocation();
  const auth = parseStorage(storageKey);
  const isAuthorized = auth && (!allowedRoles || allowedRoles.includes(auth.role));
  if (!isAuthorized) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }
  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ── Public Routes ─────────────────────────── */}
        <Route path="/"         element={<Mainpage />}  />
        <Route path="/about"    element={<Aboutus />}   />
        <Route path="/auth"     element={<Auth />}      />
        <Route path="/contact"  element={<Contactus />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/blogs"    element={<Blogs />}     />

        {/* ── Console Routes ─────────────────────────── */}
        <Route path="/admindashboard/*" element={<Navigate to="/consoledashboard" replace />} />
        <Route
          path="/consoledashboard"
          element={
            <ProtectedRoute storageKey="kisansathiUser" redirectTo="/auth">
              <Admindash />
            </ProtectedRoute>
          }
        >
          <Route index                   element={<AdminOverview />}      />
          <Route path="users"            element={<ManageUsers />}        />
          <Route path="experts"          element={<ManageExperts />}      />
          <Route path="notifications"    element={<AdminNotifications />} />
          <Route path="settings"         element={<AdminSettings />}      />
        </Route>

        {/* ── Farmer Routes ─────────────────────────── */}
        <Route
          path="/farmerdashboard"
          element={
            <ProtectedRoute storageKey="kisansathiUser" allowedRoles={["farmer"]} redirectTo="/auth">
              <FarmerDashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index                     element={<FarmerOverview />}      />
          <Route path="aiassistant"         element={<AIAssistant />}          />
          <Route path="croprecommendation" element={<CropRecommendation />}  />
          <Route path="experthelp"         element={<ExpertHelp />}          />
          <Route path="pestdetection"      element={<PestDetection />}       />
          <Route path="weather"            element={<Weather />}             />
          <Route path="notifications"      element={<FarmerNotifications />} />
          <Route path="settings"           element={<FarmerSettings />}      />
          <Route path="setting"            element={<FarmerSettings />}      />
          <Route path="schemes"            element={<GovtSchemes />}         />
          <Route path="expert-connect"     element={<ExpertList />}          />
          <Route path="expert-connect/:id" element={<ExpertProfilePage />}   />
          <Route path="expert-connect/:id/book" element={<ExpertBooking />}  />
          <Route path="call/:roomId"        element={<JitsiCall />}          />
        </Route>

        {/* ── Expert Routes ─────────────────────────── */}
        <Route
          path="/expertdashboard"
          element={
            <ProtectedRoute storageKey="kisansathiUser" allowedRoles={["expert"]} redirectTo="/auth">
              <ExpertDashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index                    element={<ExpertOverview />}     />
          <Route path="casehistory"       element={<CaseHistory />}        />
          <Route path="pendingqueries"    element={<PendingQueries />}     />
          <Route path="respondtofarmers"  element={<RespondtoFarmers />}   />
          <Route path="notification"      element={<ExpertNotification />} />
          <Route path="setting"           element={<ExpertSetting />}      />
          <Route path="settings"          element={<ExpertSetting />}      />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;