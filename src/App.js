import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import GetStarted from "./pages/GetStarted";
import Register from "./pages/Register";
import Login from "./pages/Login";

import MainLayout from "./MainLayout";
import Dashboard from "./components/Dashboard";
import Portfolio from "./components/Portfolio";
import Transactions from "./components/Transactions";
import Settings from "./components/Settings";
import AddInvestment from "./components/AddInvestment";

function App() {
  return (
    <Router>
      <Routes>

        {/* ✅ Public Pages */}
        <Route path="/" element={<GetStarted />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ✅ Protected Pages (with Sidebar) */}
        <Route path="/dashboard" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
        </Route>

        <Route path="/portfolio" element={<MainLayout />}>
          <Route index element={<Portfolio />} />
        </Route>

        <Route path="/transactions" element={<MainLayout />}>
          <Route index element={<Transactions />} />
        </Route>

        <Route path="/settings" element={<MainLayout />}>
          <Route index element={<Settings />} />
        </Route>

        <Route path="/add" element={<MainLayout />}>
          <Route index element={<AddInvestment />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;