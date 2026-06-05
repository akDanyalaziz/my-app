import React, { useState } from 'react';
import { useAuth } from '../context/authContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/dashboard/Sidebar';
import Topbar from '../components/dashboard/Topbar';
import Overview from '../components/dashboard/Overview';
import Profile from '../components/dashboard/Profile';
import Complaints from '../components/dashboard/Complaints';
import Settings from '../components/dashboard/Settings';


const StudentDashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center animate-pulse">
            <span className="text-white font-bold text-lg">U</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 rounded-full bg-green-500 animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 rounded-full bg-green-500 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
          <p className="text-sm text-gray-400 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return <Overview setActiveSection={setActiveSection} />;
      case 'profile':
        return <Profile />;
      case 'complaints':
        return <Complaints />;
      case 'notifications':
        return (
          <div className="space-y-4 animate-fade-in">
            <h2 className="text-xl font-bold text-gray-800">Notifications</h2>
            <div className="space-y-3">
              {[
                { title: 'Complaint #1023 status updated', desc: 'Your complaint about Library AC has been moved to In Progress.', time: '2 minutes ago', type: 'status' },
                { title: 'New announcement from administration', desc: 'Spring semester exam schedule has been published. Check the portal for details.', time: '1 hour ago', type: 'info' },
                { title: 'Complaint #1020 has been resolved', desc: 'Your complaint about cafeteria hygiene has been resolved.', time: '3 hours ago', type: 'resolved' },
                { title: 'Application APP-001 approved', desc: 'Your leave application has been approved by the admin.', time: '1 day ago', type: 'approved' },
                { title: 'System maintenance notice', desc: 'The portal will be down for maintenance on Apr 10, 2026 from 2:00 AM to 4:00 AM.', time: '2 days ago', type: 'info' },
              ].map((notif, i) => (
                <div key={i} className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-all duration-300 animate-slide-up opacity-0 stagger-${Math.min(i + 1, 6)}`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      notif.type === 'status' ? 'bg-blue-100 text-blue-600' :
                      notif.type === 'resolved' ? 'bg-green-100 text-green-600' :
                      notif.type === 'approved' ? 'bg-emerald-100 text-emerald-600' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      <span className="text-lg">
                        {notif.type === 'status' ? '🔄' :
                         notif.type === 'resolved' ? '✅' :
                         notif.type === 'approved' ? '✅' : '📢'}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-gray-800">{notif.title}</h4>
                      <p className="text-xs text-gray-400 mt-1">{notif.desc}</p>
                      <p className="text-[11px] text-gray-300 mt-2">{notif.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'settings':
        return <Settings />;
      default:
        return <Overview setActiveSection={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" id="student-dashboard">
      {/* Sidebar */}
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Topbar */}
      <Topbar activeSection={activeSection} />

      {/* Main Content */}
      <main
        className="pt-6 px-6 pb-8 transition-all duration-300"
        style={{
          marginLeft: 'var(--sidebar-width)',
          marginTop: 'var(--topbar-height)',
        }}
      >
        {renderSection()}
      </main>
    </div>
  );
};

export default StudentDashboard;
