import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  HiOutlineClipboardList,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
  HiOutlineXCircle,
  HiOutlineArrowUp,
  HiOutlineArrowRight,
  HiOutlineTrendingUp,
  HiOutlineUserGroup,
  HiOutlineChartBar,
} from 'react-icons/hi';

const AdminOverview = ({ setActiveSection }) => {
  const [dashData, setDashData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:3000/api/complaints/stats', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.data.success) {
          setDashData(response.data);
        }
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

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

  const categoryColors = {
    'Admin': 'bg-blue-500',
    'Academic': 'bg-purple-500',
    'Hostel': 'bg-teal-500',
    'Library': 'bg-amber-500',
    'Transport': 'bg-red-500',
    'Other': 'bg-gray-500',
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center animate-pulse">
            <HiOutlineClipboardList className="w-5 h-5 text-white" />
          </div>
          <p className="text-sm text-gray-400 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const s = dashData?.stats || {};
  const stats = [
    { title: 'Total Complaints', value: s.totalComplaints || 0, change: `${s.resolutionRate || 0}% resolved`, icon: HiOutlineClipboardList, color: 'from-blue-500 to-blue-600', textColor: 'text-blue-600' },
    { title: 'Pending', value: s.pending || 0, change: 'Awaiting review', icon: HiOutlineClock, color: 'from-amber-500 to-orange-500', textColor: 'text-amber-600' },
    { title: 'In Progress', value: s.inProgress || 0, change: 'Being handled', icon: HiOutlineTrendingUp, color: 'from-purple-500 to-purple-600', textColor: 'text-purple-600' },
    { title: 'Resolved', value: s.resolved || 0, change: `${s.avgResolutionDays || 0}d avg time`, icon: HiOutlineCheckCircle, color: 'from-teal-500 to-cyan-600', textColor: 'text-teal-600' },
    { title: 'Rejected', value: s.rejected || 0, change: `${s.totalComplaints > 0 ? Math.round((s.rejected / s.totalComplaints) * 100) : 0}% of total`, icon: HiOutlineXCircle, color: 'from-red-500 to-rose-600', textColor: 'text-red-500' },
    { title: 'Total Students', value: s.totalStudents || 0, change: `${s.pendingStudents || 0} pending`, icon: HiOutlineUserGroup, color: 'from-indigo-500 to-indigo-600', textColor: 'text-indigo-600' },
  ];

  const recentComplaints = (dashData?.recentComplaints || []).map(c => ({
    id: c.complaintId,
    _id: c._id,
    title: c.title,
    student: c.userId?.name || 'Unknown',
    category: c.category,
    priority: c.priority,
    status: c.status,
    date: new Date(c.createdAt).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
  }));

  const categoryBreakdown = (dashData?.categoryBreakdown || []).map(cat => ({
    name: cat.name,
    count: cat.count,
    percentage: cat.percentage,
    color: categoryColors[cat.name] || 'bg-gray-500',
  }));

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-500 rounded-2xl p-6 text-white relative overflow-hidden animate-fade-in">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-1/3 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />
        <div className="absolute top-4 right-8 w-20 h-20 bg-white/5 rounded-full" />
        <div className="relative z-10">
          <p className="text-teal-100 text-sm font-medium">Welcome back,</p>
          <h2 className="text-2xl font-bold mt-1">Admin Dashboard</h2>
          <p className="text-teal-100/80 text-sm mt-2 max-w-lg">
            Manage all complaints, track resolution progress, and generate reports. You have <span className="text-white font-semibold">{s.pending || 0} pending</span> complaints awaiting review.
          </p>
          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={() => setActiveSection('complaints')}
              className="inline-flex items-center gap-2 bg-white text-teal-700 px-5 py-2 rounded-xl text-sm font-semibold hover:bg-teal-50 transition-all duration-200 shadow-md hover:shadow-lg"
              id="admin-overview-view-complaints-btn"
            >
              <HiOutlineClipboardList className="w-4 h-4" />
              View All Complaints
            </button>
            <button
              onClick={() => setActiveSection('reports')}
              className="inline-flex items-center gap-2 bg-white/15 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-white/25 transition-all duration-200 border border-white/20"
              id="admin-overview-reports-btn"
            >
              <HiOutlineChartBar className="w-4 h-4" />
              View Reports
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className={`bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 animate-slide-up opacity-0 stagger-${Math.min(index + 1, 6)}`}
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

      {/* Two Column Layout: Recent Complaints + Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Complaints Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-800">Recent Complaints</h3>
              <p className="text-xs text-gray-400 mt-0.5">Latest complaints from students</p>
            </div>
            <button
              onClick={() => setActiveSection('complaints')}
              className="text-teal-600 text-sm font-semibold hover:text-teal-700 flex items-center gap-1 transition-colors"
            >
              View All <HiOutlineArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="overflow-x-auto">
            {recentComplaints.length > 0 ? (
              <table className="w-full" id="admin-overview-complaints-table">
                <thead>
                  <tr className="bg-gray-50/80">
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Student</th>
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Priority</th>
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {recentComplaints.map((complaint) => (
                    <tr key={complaint._id} className="hover:bg-gray-50/50 transition-colors cursor-pointer" onClick={() => setActiveSection('complaints')}>
                      <td className="px-6 py-3.5 text-sm font-semibold text-teal-600">{complaint.id}</td>
                      <td className="px-6 py-3.5">
                        <p className="text-sm font-medium text-gray-700">{complaint.title}</p>
                        <p className="text-[11px] text-gray-400">{complaint.category}</p>
                      </td>
                      <td className="px-6 py-3.5 text-sm text-gray-600">{complaint.student}</td>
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
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="px-6 py-12 text-center">
                <HiOutlineClipboardList className="w-10 h-10 text-gray-300 mx-auto" />
                <p className="text-sm text-gray-400 mt-2">No complaints yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-800">By Category</h3>
            <p className="text-xs text-gray-400 mt-0.5">Complaint distribution</p>
          </div>
          <div className="p-6 space-y-4">
            {categoryBreakdown.length > 0 ? categoryBreakdown.map((cat, index) => (
              <div key={cat.name} className={`animate-slide-up opacity-0 stagger-${Math.min(index + 1, 6)}`}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-gray-700">{cat.name}</span>
                  <span className="text-xs font-semibold text-gray-500">{cat.count} ({cat.percentage}%)</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${cat.color} transition-all duration-1000`}
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
              </div>
            )) : (
              <p className="text-sm text-gray-400 text-center py-4">No data yet</p>
            )}
          </div>
          <div className="px-6 pb-5">
            <button
              onClick={() => setActiveSection('reports')}
              className="w-full text-center text-teal-600 text-sm font-semibold hover:text-teal-700 flex items-center justify-center gap-1 py-2 rounded-xl hover:bg-teal-50 transition-all"
            >
              Full Analytics <HiOutlineArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
        <button
          onClick={() => setActiveSection('complaints')}
          className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-teal-200 transition-all duration-300 group"
          id="admin-quick-action-complaints"
        >
          <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center group-hover:bg-teal-200 transition-colors">
            <HiOutlineClipboardList className="w-6 h-6 text-teal-600" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-gray-800 text-sm">Manage Complaints</p>
            <p className="text-xs text-gray-400">Review & resolve issues</p>
          </div>
          <HiOutlineArrowRight className="w-5 h-5 text-gray-300 ml-auto group-hover:text-teal-500 group-hover:translate-x-1 transition-all" />
        </button>

        <button
          onClick={() => setActiveSection('reports')}
          className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all duration-300 group"
          id="admin-quick-action-reports"
        >
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
            <HiOutlineChartBar className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-gray-800 text-sm">View Reports</p>
            <p className="text-xs text-gray-400">Analytics & insights</p>
          </div>
          <HiOutlineArrowRight className="w-5 h-5 text-gray-300 ml-auto group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
        </button>

        <button
          onClick={() => setActiveSection('students')}
          className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-purple-200 transition-all duration-300 group"
          id="admin-quick-action-students"
        >
          <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center group-hover:bg-purple-200 transition-colors">
            <HiOutlineUserGroup className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-gray-800 text-sm">Manage Students</p>
            <p className="text-xs text-gray-400">{s.pendingStudents || 0} pending approval</p>
          </div>
          <HiOutlineArrowRight className="w-5 h-5 text-gray-300 ml-auto group-hover:text-purple-500 group-hover:translate-x-1 transition-all" />
        </button>
      </div>
    </div>
  );
};

export default AdminOverview;
