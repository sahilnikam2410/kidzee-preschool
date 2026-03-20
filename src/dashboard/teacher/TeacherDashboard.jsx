import { Routes, Route, Navigate } from 'react-router-dom';
import { FaHome, FaUserGraduate, FaClipboardCheck, FaCalendarAlt, FaEnvelope } from 'react-icons/fa';
import DashboardLayout from '../components/DashboardLayout';
import TeacherOverview from './TeacherOverview';
import TeacherStudents from './TeacherStudents';
import TeacherAttendance from './TeacherAttendance';
import TeacherSchedule from './TeacherSchedule';
import TeacherMessages from './TeacherMessages';

const navItems = [
  { name: 'Overview', path: '/dashboard/teacher', icon: FaHome },
  { name: 'My Students', path: '/dashboard/teacher/students', icon: FaUserGraduate },
  { name: 'Attendance', path: '/dashboard/teacher/attendance', icon: FaClipboardCheck },
  { name: 'Schedule', path: '/dashboard/teacher/schedule', icon: FaCalendarAlt },
  { name: 'Messages', path: '/dashboard/teacher/messages', icon: FaEnvelope, badge: 1 },
];

export default function TeacherDashboard() {
  return (
    <DashboardLayout navItems={navItems}>
      <Routes>
        <Route index element={<TeacherOverview />} />
        <Route path="students" element={<TeacherStudents />} />
        <Route path="attendance" element={<TeacherAttendance />} />
        <Route path="schedule" element={<TeacherSchedule />} />
        <Route path="messages" element={<TeacherMessages />} />
        <Route path="*" element={<Navigate to="/dashboard/teacher" replace />} />
      </Routes>
    </DashboardLayout>
  );
}
