import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import FirstUser from './pages/FirstUser';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Trucks from './pages/Trucks';
import Trips from './pages/Trips';
import Merchandises from './pages/Merchandises';
import Payments from './pages/Payments';
import Users from './pages/Users';
import DebugAuth from './pages/DebugAuth';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/first-user" element={<FirstUser />} />
        <Route path="/debug-auth" element={<DebugAuth />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/trucks" element={<Trucks />} />
        <Route path="/trips" element={<Trips />} />
        <Route path="/merchandises" element={<Merchandises />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/users" element={<Users />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
