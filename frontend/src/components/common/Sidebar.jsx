import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  ClipboardList,
  MessageSquare,
  Bell,
  Brain,
  TrendingUp,
  Home,
  FileText,
  Send,
  UserCircle
} from 'lucide-react';

const Sidebar = ({ role }) => {
  const adminLinks = [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/members', icon: Users, label: 'Members' },
    { to: '/admin/equipment', icon: Dumbbell, label: 'Equipment' },
    { to: '/admin/workouts', icon: ClipboardList, label: 'Workout Plans' },
    { to: '/admin/requests', icon: MessageSquare, label: 'Requests' },
    { to: '/admin/notices', icon: Bell, label: 'Notices' },
    { to: '/admin/ml-models', icon: Brain, label: 'ML Models' },
    { to: '/admin/traffic', icon: TrendingUp, label: 'Traffic' }
  ];

  const memberLinks = [
    { to: '/member', icon: Home, label: 'Dashboard' },
    { to: '/member/workout', icon: FileText, label: 'My Workout' },
    { to: '/member/request', icon: Send, label: 'Request Change' },
    { to: '/member/notices', icon: Bell, label: 'Notices' },
    { to: '/member/profile', icon: UserCircle, label: 'Profile' }
  ];

  const links = (role === 'admin' || role === 'trainer') ? adminLinks : memberLinks;

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <link.icon size={20} />
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;