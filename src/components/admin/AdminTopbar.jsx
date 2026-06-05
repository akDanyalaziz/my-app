import React, { useState } from 'react';
import {
  HiOutlineBell,
  HiOutlineSearch,
  HiOutlineMenu,
  HiOutlineChevronDown,
  HiOutlineShieldCheck,
} from 'react-icons/hi';
import { useAuth } from '../../context/authContext';
import { useNavigate } from 'react-router-dom';

const AdminTopbar = ({ activeSection }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const sectionTitles = {
    overview: 'Admin Dashboard',
    complaints: 'All Complaints',
    students: 'Student Registrations',
    reports: 'Reports & Analytics',
    notifications: 'Notifications',
    settings: 'Settings',
  };

  const notifications = [
    { id: 1, text: 'New complaint #1028 submitted by Ahmad Khan', time: '1 min ago', unread: true },
    { id: 2, text: 'Complaint #1023 escalated to High priority', time: '15 min ago', unread: true },
    { id: 3, text: 'Complaint #1020 awaiting your review', time: '1 hour ago', unread: true },
    { id: 4, text: '3 complaints pending for more than 48 hours', time: '2 hours ago', unread: false },
    { id: 5, text: 'Monthly report for March is ready', time: '1 day ago', unread: false },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header
      className="fixed top-0 right-0 bg-gradient-to-r from-teal-700 via-teal-600 to-teal-700 shadow-lg z-40 flex items-center justify-between px-6"
      style={{
        left: 'var(--sidebar-width)',
        height: 'var(--topbar-height)',
      }}
    >
      {/* Left: Breadcrumb / Title */}
      <div className="flex items-center gap-4">
        <button className="lg:hidden p-2 rounded-lg hover:bg-white/10 text-white transition-colors">
          <HiOutlineMenu className="w-5 h-5" />
        </button>
        <div>
          <p className="text-white/60 text-[11px] font-medium uppercase tracking-wider">
            Admin Portal
          </p>
          <h2 className="text-white text-lg font-bold -mt-0.5">
            {sectionTitles[activeSection] || 'Dashboard'}
          </h2>
        </div>
      </div>

      {/* Center: "Admin" Label */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center gap-2">
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-1.5 rounded-full border border-white/10">
          <HiOutlineShieldCheck className="w-4 h-4 text-amber-300" />
          <span className="text-white font-semibold text-sm tracking-wide">Admin</span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="hidden sm:flex items-center bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2 border border-white/5 focus-within:bg-white/15 focus-within:border-white/20 transition-all duration-200">
          <HiOutlineSearch className="w-4 h-4 text-white/50" />
          <input
            type="text"
            placeholder="Search complaints..."
            className="bg-transparent border-none outline-none text-white text-sm ml-2 w-36 placeholder:text-white/40 focus:w-48 transition-all duration-300"
            id="admin-topbar-search"
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifDropdown(!showNotifDropdown);
              setShowProfileDropdown(false);
            }}
            className="relative p-2.5 rounded-xl hover:bg-white/10 text-white transition-all duration-200"
            id="admin-topbar-notifications"
          >
            <HiOutlineBell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold flex items-center justify-center border-2 border-teal-600">
              5
            </span>
          </button>

          {/* Notifications Dropdown */}
          {showNotifDropdown && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-fade-in">
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                <p className="font-semibold text-gray-800 text-sm">Notifications</p>
                <span className="text-[11px] font-semibold bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
                  3 new
                </span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer ${notif.unread ? 'bg-teal-50/50' : ''
                      }`}
                  >
                    <div className="flex items-start gap-3">
                      {notif.unread && (
                        <div className="w-2 h-2 rounded-full bg-teal-500 mt-1.5 flex-shrink-0" />
                      )}
                      <div>
                        <p className="text-sm text-gray-700">{notif.text}</p>
                        <p className="text-[11px] text-gray-400 mt-1">{notif.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100 text-center">
                <button className="text-teal-600 text-xs font-semibold hover:text-teal-700">
                  View All Notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileDropdown(!showProfileDropdown);
              setShowNotifDropdown(false);
            }}
            className="flex items-center gap-2 p-1.5 pr-3 rounded-xl hover:bg-white/10 transition-all duration-200"
            id="admin-topbar-profile"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-300 to-orange-500 flex items-center justify-center text-orange-900 font-bold text-xs shadow-md">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
            </div>
            <span className="text-white text-sm font-medium hidden sm:block">
              {user?.name || 'Admin'}
            </span>
            <HiOutlineChevronDown className="w-3 h-3 text-white/60" />
          </button>

          {showProfileDropdown && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-fade-in">
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
                <p className="font-semibold text-gray-800 text-sm">{user?.name || 'Admin'}</p>
                <p className="text-[11px] text-gray-400 mt-0.5">{user?.email || 'admin@university.edu'}</p>
              </div>
              <div className="py-1">
                <button className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                  Settings
                </button>
                <button 
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminTopbar;
