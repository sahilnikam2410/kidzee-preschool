import { Routes, Route, Navigate } from 'react-router-dom';
import { FaHome, FaChild, FaClipboardCheck, FaChartLine, FaMoneyBill, FaEnvelope } from 'react-icons/fa';
import DashboardLayout from '../components/DashboardLayout';
import ParentOverview from './ParentOverview';
import ParentChild from './ParentChild';
import ParentAttendance from './ParentAttendance';
import ParentProgress from './ParentProgress';
import ParentFees from './ParentFees';
import ParentMessages from './ParentMessages';

const navItems = [
  { name: 'Overview', path: '/dashboard/parent', icon: FaHome },
  { name: 'My Child', path: '/dashboard/parent/child', icon: FaChild },
  { name: 'Attendance', path: '/dashboard/parent/attendance', icon: FaClipboardCheck },
  { name: 'Progress Reports', path: '/dashboard/parent/progress', icon: FaChartLine },
  { name: 'Fees', path: '/dashboard/parent/fees', icon: FaMoneyBill },
  { name: 'Messages', path: '/dashboard/parent/messages', icon: FaEnvelope, badge: 1 },
];

export default function ParentDashboard() {
  return (
    <DashboardLayout navItems={navItems}>
      <Routes>
        <Route index element={<ParentOverview />} />
        <Route path="child" element={<ParentChild />} />
        <Route path="attendance" element={<ParentAttendance />} />
        <Route path="progress" element={<ParentProgress />} />
        <Route path="fees" element={<ParentFees />} />
        <Route path="messages" element={<ParentMessages />} />
        <Route path="*" element={<Navigate to="/dashboard/parent" replace />} />
      </Routes>
    </DashboardLayout>
  );
}
