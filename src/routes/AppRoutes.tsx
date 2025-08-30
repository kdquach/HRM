import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { PrivateRoute } from './PrivateRoute';
import { AdminLayout } from '../layouts/AdminLayout';
import { UserLayout } from '../layouts/UserLayout';
import { LoginPage } from '../pages/LoginPage';

// Admin Pages
import { AdminDashboard } from '../pages/admin/Dashboard';
import { EmployeeList } from '../features/employees/EmployeeList';
import { DepartmentList } from '../features/departments/DepartmentList';
import { PayrollList } from '../features/payroll/PayrollList';
import { RecruitmentList } from '../features/recruitment/RecruitmentList';
import { LeaveList } from '../features/leave/LeaveList';
import { PerformanceList } from '../features/performance/PerformanceList';

// User Pages
import { UserDashboard } from '../pages/user/Dashboard';
import { UserProfile } from '../pages/user/Profile';
import { UserAttendance } from '../pages/user/Attendance';
import { UserLeaveRequests } from '../pages/user/LeaveRequests';

export const AppRoutes: React.FC = () => {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />

      {/* Root redirect */}
      <Route 
        path="/" 
        element={
          isAuthenticated ? (
            <Navigate to={user?.role === 'admin' ? '/admin/dashboard' : '/user/dashboard'} replace />
          ) : (
            <Navigate to="/login" replace />
          )
        } 
      />

      {/* Admin Routes */}
      <Route path="/admin" element={
        <PrivateRoute requiredRole="admin">
          <AdminLayout />
        </PrivateRoute>
      }>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="employees" element={<EmployeeList />} />
        <Route path="departments" element={<DepartmentList />} />
        <Route path="payroll" element={<PayrollList />} />
        <Route path="recruitment" element={<RecruitmentList />} />
        <Route path="leave" element={<LeaveList />} />
        <Route path="performance" element={<PerformanceList />} />
        <Route path="reports" element={<div>Reports Page - Coming Soon</div>} />
      </Route>

      {/* User Routes */}
      <Route path="/user" element={
        <PrivateRoute requiredRole="user">
          <UserLayout />
        </PrivateRoute>
      }>
        <Route index element={<Navigate to="/user/dashboard" replace />} />
        <Route path="dashboard" element={<UserDashboard />} />
        <Route path="profile" element={<UserProfile />} />
        <Route path="attendance" element={<UserAttendance />} />
        <Route path="leave-requests" element={<UserLeaveRequests />} />
        <Route path="payslips" element={<div>Payslips Page - Coming Soon</div>} />
        <Route path="goals" element={<div>Goals & Performance Page - Coming Soon</div>} />
      </Route>

      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};