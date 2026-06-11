/* MARKER-MAKE-KIT-INVOKED */
import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { ConfigProvider, App as AntApp } from "antd";
import { AppLayout } from "./components/AppLayout";
import { Dashboard } from "./pages/Dashboard";
import { ProjectDetails } from "./pages/ProjectDetails";
import { ProjectSetupImport } from "./pages/ProjectSetupImport";
import { ManualProjectCreation } from "./pages/ManualProjectCreation";
import { SOWUpload } from "./pages/SOWUpload";
import { MilestoneManagement } from "./pages/MilestoneManagement";
import { InvoiceTracking } from "./pages/InvoiceTracking";
import { PendingInvoice } from "./pages/PendingInvoice";
import { ProjectReview } from "./pages/ProjectReview";
import { ManagerAttention } from "./pages/ManagerAttention";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import "antd/dist/reset.css";

const antdTheme = {
  token: {
    colorPrimary: "#1677ff",
    borderRadius: 8,
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  },
  components: {
    Table: { headerBg: "#fafafa", borderColor: "#f0f0f0" },
    Card: { boxShadow: "none" },
    Menu: {
      itemSelectedBg: "rgba(22, 119, 255, 0.15)",
      itemSelectedColor: "#1677ff",
    },
  },
};

interface AuthUser {
  name: string;
  email: string;
  role: string;
}

export default function App() {
  const [user, setUser] = useState<AuthUser | null>(null);

  const handleLogin = (u: AuthUser) => setUser(u);
  const handleLogout = () => setUser(null);

  return (
    <ConfigProvider theme={antdTheme}>
      <AntApp>
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route
              path="/login"
              element={
                user ? <Navigate to="/" replace /> : <Login onLogin={handleLogin} />
              }
            />
            <Route
              path="/register"
              element={
                user ? <Navigate to="/" replace /> : <Register onLogin={handleLogin} />
              }
            />

            {/* Protected routes */}
            {user ? (
              <Route
                path="/*"
                element={
                  <AppLayout user={user} onLogout={handleLogout}>
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/projects/:id" element={<ProjectDetails />} />
                      <Route path="/import" element={<ProjectSetupImport />} />
                      <Route path="/create" element={<ManualProjectCreation />} />
                      <Route path="/sow" element={<SOWUpload />} />
                      <Route path="/milestones" element={<MilestoneManagement />} />
                      <Route path="/invoices" element={<InvoiceTracking />} />
                      <Route path="/pending-invoices" element={<PendingInvoice />} />
                      <Route path="/review" element={<ProjectReview />} />
                      <Route path="/manager-attention" element={<ManagerAttention />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </AppLayout>
                }
              />
            ) : (
              <Route path="*" element={<Navigate to="/login" replace />} />
            )}
          </Routes>
        </BrowserRouter>
      </AntApp>
    </ConfigProvider>
  );
}
