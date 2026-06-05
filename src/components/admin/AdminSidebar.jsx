import React from 'react';
import { 
  HiOutlineHome,
  HiOutlineClipboardList,
  HiOutlineChartBar,
  HiOutlineBell,
  HiOutlineCog,
  HiOutlineLogout,
  HiOutlineShieldCheck,
  HiOutlineUserGroup,
} from 'react-icons/hi';
import { useAuth } from '../../context/authContext';
import { useNavigate } from 'react-router-dom';

const AdminSidebar = ({ activeSection, setActiveSection }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    {
      id: 'overview',
      label: 'Dashboard',
      icon: HiOutlineHome,
      description: 'Overview & Stats',
    },
    {
      id: 'complaints',
      label: 'All Complaints',
      icon: HiOutlineClipboardList,
      description: 'Manage Complaints',
    },
    {
      id: 'students',
      label: 'Students',
      icon: HiOutlineUserGroup,
      description: 'Manage Students',
    },
    {
      id: 'reports',
      label: 'Reports & Analytics',
      icon: HiOutlineChartBar,
      description: 'Data Insights',
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: HiOutlineBell,
      description: 'System Alerts',
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: HiOutlineCog,
      description: 'Preferences',
    },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="fixed left-0 top-0 h-screen flex flex-col bg-gradient-to-b from-teal-800 via-teal-700 to-teal-900 text-white shadow-2xl z-50"
      style={{ width: 'var(--sidebar-width)' }}
    >
      {/* Logo / Brand Section */}
      <div className="px-6 pt-7 pb-5 border-b border-teal-600/40">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center shadow-lg border border-white/10">
            <span className="text-xl font-extrabold tracking-tight text-white">U</span>
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-wide text-white">UCMS</h1>
            <p className="text-[10px] font-medium text-teal-200/70 tracking-widest uppercase mt-0.5">
              Admin Portal
            </p>
          </div>
        </div>
      </div>

      {/* User Mini Card */}
      <div className="px-4 py-4">
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-3 py-3 border border-white/5 hover:bg-white/15 transition-all duration-300 cursor-pointer"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 flex items-center justify-center text-orange-900 font-bold text-sm shadow-md">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">
              {user?.name || 'Admin'}
            </p>
            <div className="flex items-center gap-1.5">
              <HiOutlineShieldCheck className="w-3 h-3 text-amber-300" />
              <p className="text-[11px] text-amber-200/80 truncate font-medium">
                Administrator
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-2 overflow-y-auto">
        <p className="text-[10px] font-semibold text-teal-300/50 uppercase tracking-widest px-3 mb-2">
          Menu
        </p>
        <ul className="space-y-1">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveSection(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left
                    transition-all duration-200 group relative
                    animate-slide-left opacity-0 stagger-${index + 1}
                    ${isActive 
                      ? 'bg-white text-teal-800 shadow-lg shadow-teal-900/30' 
                      : 'text-teal-100 hover:bg-white/10 hover:text-white'
                    }
                  `}
                  id={`admin-sidebar-${item.id}`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-teal-500 rounded-r-full -ml-3" />
                  )}
                  <div className={`
                    w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200
                    ${isActive 
                      ? 'bg-teal-100 text-teal-700' 
                      : 'bg-white/5 group-hover:bg-white/10'
                    }
                  `}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${isActive ? 'text-teal-800' : ''}`}>
                      {item.label}
                    </p>
                  </div>
                  {item.id === 'notifications' && (
                    <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center shadow-md">
                      5
                    </span>
                  )}
                  {item.id === 'complaints' && (
                    <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center shadow-md">
                      8
                    </span>
                  )}
                  {item.id === 'students' && (
                    <span className="w-5 h-5 rounded-full bg-teal-500 text-white text-[10px] font-bold flex items-center justify-center shadow-md">
                      ●
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-teal-600/30">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-200 hover:bg-red-500/20 hover:text-red-100 transition-all duration-200 group"
          id="admin-sidebar-logout"
        >
          <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-all duration-200">
            <HiOutlineLogout className="w-4.5 h-4.5" />
          </div>
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
