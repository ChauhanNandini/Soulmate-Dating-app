import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { auth, firebaseConfigured } from "./firebase/config";
import { setUser, setAuthReady } from "./features/auth/authSlice";
import AppLayout from "./components/layout/AppLayout";
import Home from "./pages/public/Home";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import Discover from "./pages/member/Discover";
import Dating from "./pages/member/Dating";
import Friends from "../src/pages/member/Friends";
import Chat from "./pages/member/Chat";
import Profile from "./pages/member/Profile";
import DatePlanner from "./pages/member/DatePlanner";
import Notifications from "./pages/member/Notifications";
import Settings from "./pages/member/Settings";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ModeratorDashboard from "./pages/moderator/ModeratorDashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import Legal from "./pages/public/Legal";

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!firebaseConfigured) {
      dispatch(setAuthReady());
      return undefined;
    }
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      dispatch(setUser(user ? { uid: user.uid, email: user.email } : null));
      dispatch(setAuthReady());
    });
    return unsubscribe;
  }, [dispatch]);

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/discover" element={<ProtectedRoute><Discover /></ProtectedRoute>} />
        <Route path="/dating" element={<ProtectedRoute><Dating /></ProtectedRoute>} />
        <Route path="/friends" element={<ProtectedRoute><Friends /></ProtectedRoute>} />
        <Route path="/matches" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
        <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/date-planner" element={<ProtectedRoute><DatePlanner /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        <Route path="/moderator" element={<ProtectedRoute><ModeratorDashboard /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        {["/contact", "/privacy", "/terms"].map((p) => <Route key={p} path={p} element={<Legal />} />)}
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}
