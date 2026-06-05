import React from 'react';
import {
  HiOutlineClipboardList,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
  HiOutlineArrowUp,
  HiOutlineArrowRight,
  HiOutlineDocumentText,
  HiOutlineTrendingUp,
} from 'react-icons/hi';

const Overview = ({ setActiveSection }) => {
  const stats = [
    {
      title: 'Total Complaints',
      value: '12',
      change: '+2 this month',
      icon: HiOutlineClipboardList,
      color: 'from-blue-500 to-blue-600',
      bgLight: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      title: 'Pending',
      value: '3',
      change: '1 new today',
      icon: HiOutlineClock,
      color: 'from-amber-500 to-orange-500',
      bgLight: 'bg-amber-50',
      textColor: 'text-amber-600',
    },
    {
      title: 'In Progress',
      value: '4',
      change: '2 updated',
      icon: HiOutlineTrendingUp,
      color: 'from-purple-500 to-purple-600',
      bgLight: 'bg-purple-50',
      textColor: 'text-purple-600',
    },
    {
      title: 'Resolved',
      value: '5',
      change: '83% rate',
      icon: HiOutlineCheckCircle,
      color: 'from-teal-500 to-cyan-600',
      bgLight: 'bg-teal-50',
      textColor: 'text-teal-600',
    },
  ];

  const recentComplaints = [
    { id: '#1023', title: 'Library AC not working', category: 'Admin', priority: 'High', status: 'In Progress', date: 'Apr 04, 2026' },
    { id: '#1022', title: 'Hostel water supply issue', category: 'Hostel', priority: 'High', status: 'Pending', date: 'Apr 03, 2026' },
    { id: '#1021', title: 'Course registration error', category: 'Academic', priority: 'Medium', status: 'In Progress', date: 'Apr 02, 2026' },
    { id: '#1020', title: 'Cafeteria hygiene concern', category: 'Admin', priority: 'Low', status: 'Resolved', date: 'Apr 01, 2026' },
    { id: '#1019', title: 'Lab equipment malfunction', category: 'Academic', priority: 'Medium', status: 'Resolved', date: 'Mar 30, 2026' },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Pending': return 'bg-amber-100 text-amber-700 border border-amber-200';
      case 'In Progress': return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'Resolved': return 'bg-teal-100 text-teal-700 border border-teal-200';
      case 'Rejected': return 'bg-red-100 text-red-700 border border-red-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'High': return 'text-red-500';
      case 'Medium': return 'text-amber-500';
      case 'Low': return 'text-teal-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-500 rounded-2xl p-6 text-white relative overflow-hidden animate-fade-in">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-1/3 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />
        <div className="relative z-10">
          <p className="text-teal-100 text-sm font-medium">Welcome back,</p>
          <h2 className="text-2xl font-bold mt-1">Student Dashboard</h2>
          <p className="text-teal-100/80 text-sm mt-2 max-w-lg">
            Track your complaints, submit applications, and stay updated with the latest notifications from the administration.
          </p>
          <button
            onClick={() => setActiveSection('complaints')}
            className="mt-4 inline-flex items-center gap-2 bg-white text-teal-700 px-5 py-2 rounded-xl text-sm font-semibold hover:bg-teal-50 transition-all duration-200 shadow-md hover:shadow-lg"
            id="overview-new-complaint-btn"
          >
            <HiOutlineDocumentText className="w-4 h-4" />
            Submit New Complaint
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className={`bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 animate-slide-up opacity-0 stagger-${index + 1}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
                </div>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                <HiOutlineArrowUp className={`w-3 h-3 ${stat.textColor}`} />
                <span className={`text-xs font-medium ${stat.textColor}`}>{stat.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Complaints Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-800">Recent Complaints</h3>
            <p className="text-xs text-gray-400 mt-0.5">Your latest complaint submissions</p>
          </div>
          <button
            onClick={() => setActiveSection('complaints')}
            className="text-teal-600 text-sm font-semibold hover:text-teal-700 flex items-center gap-1 transition-colors"
          >
            View All <HiOutlineArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full" id="overview-complaints-table">
            <thead>
              <tr className="bg-gray-50/80">
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Title</th>
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentComplaints.map((complaint) => (
                <tr key={complaint.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-3.5 text-sm font-semibold text-teal-600">{complaint.id}</td>
                  <td className="px-6 py-3.5 text-sm font-medium text-gray-700">{complaint.title}</td>
                  <td className="px-6 py-3.5">
                    <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg">
                      {complaint.category}
                    </span>
                  </td>
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <HiOutlineExclamationCircle className={`w-3.5 h-3.5 ${getPriorityStyle(complaint.priority)}`} />
                      <span className={`text-xs font-medium ${getPriorityStyle(complaint.priority)}`}>{complaint.priority}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3.5">
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg ${getStatusStyle(complaint.status)}`}>
                      {complaint.status}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-xs text-gray-400">{complaint.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
        <button
          onClick={() => setActiveSection('complaints')}
          className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-teal-200 transition-all duration-300 group"
          id="quick-action-complaint"
        >
          <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center group-hover:bg-teal-200 transition-colors">
            <HiOutlineClipboardList className="w-6 h-6 text-teal-600" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-gray-800 text-sm">New Complaint</p>
            <p className="text-xs text-gray-400">Submit a new issue</p>
          </div>
          <HiOutlineArrowRight className="w-5 h-5 text-gray-300 ml-auto group-hover:text-teal-500 group-hover:translate-x-1 transition-all" />
        </button>

        <button
          onClick={() => setActiveSection('application')}
          className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all duration-300 group"
          id="quick-action-application"
        >
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
            <HiOutlineDocumentText className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-gray-800 text-sm">Application</p>
            <p className="text-xs text-gray-400">Submit an application</p>
          </div>
          <HiOutlineArrowRight className="w-5 h-5 text-gray-300 ml-auto group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
        </button>

        <button
          onClick={() => setActiveSection('profile')}
          className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-purple-200 transition-all duration-300 group"
          id="quick-action-profile"
        >
          <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center group-hover:bg-purple-200 transition-colors">
            <HiOutlineExclamationCircle className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-gray-800 text-sm">View Profile</p>
            <p className="text-xs text-gray-400">Update your info</p>
          </div>
          <HiOutlineArrowRight className="w-5 h-5 text-gray-300 ml-auto group-hover:text-purple-500 group-hover:translate-x-1 transition-all" />
        </button>
      </div>
    </div>
  );
};

export default Overview;
