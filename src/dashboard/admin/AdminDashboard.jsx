import { Routes, Route, Navigate } from 'react-router-dom';
import { FaHome, FaUserGraduate, FaChalkboardTeacher, FaBuilding, FaEnvelope, FaNewspaper, FaCog } from 'react-icons/fa';
import DashboardLayout from '../components/DashboardLayout';
import AdminOverview from './AdminOverview';
import AdminStudents from './AdminStudents';
import AdminTeachers from './AdminTeachers';
import AdminEnquiries from './AdminEnquiries';
import AdminMessages from './AdminMessages';
import AdminSettings from './AdminSettings';

const navItems = [
  { name: 'Overview', path: '/dashboard/admin', icon: FaHome },
  { name: 'Students', path: '/dashboard/admin/students', icon: FaUserGraduate },
  { name: 'Teachers', path: '/dashboard/admin/teachers', icon: FaChalkboardTeacher },
  { name: 'Enquiries', path: '/dashboard/admin/enquiries', icon: FaBuilding, badge: 2 },
  { name: 'Messages', path: '/dashboard/admin/messages', icon: FaEnvelope },
  { name: 'Settings', path: '/dashboard/admin/settings', icon: FaCog },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout navItems={navItems}>
      <Routes>
        <Route index element={<AdminOverview />} />
        <Route path="students" element={<AdminStudents />} />
        <Route path="teachers" element={<AdminTeachers />} />
        <Route path="enquiries" element={<AdminEnquiries />} />
        <Route path="messages" element={<AdminMessages />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="*" element={<Navigate to="/dashboard/admin" replace />} />
      </Routes>
    </DashboardLayout>
  );
}
