import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  HiOutlineChartBar,
  HiOutlineTrendingUp,
  HiOutlineCalendar,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineClipboardList,
  HiOutlineXCircle,
  HiOutlineArrowUp,
  HiOutlineArrowDown,
  HiOutlineDocumentDownload,
} from 'react-icons/hi';

const AdminReports = () => {
  const [dashData, setDashData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');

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
        console.error('Failed to fetch report data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center animate-pulse">
            <HiOutlineChartBar className="w-5 h-5 text-white" />
          </div>
          <p className="text-sm text-gray-400 font-medium">Loading reports...</p>
        </div>
      </div>
    );
  }

  const s = dashData?.stats || {};
  const monthlyData = dashData?.monthlyData || [];
  const priorityStats = dashData?.priorityStats || [];
  const categoryBreakdown = dashData?.categoryBreakdown || [];

  const summaryStats = [
    { label: 'Total Received', value: s.totalComplaints || 0, change: `${s.totalStudents || 0} students`, up: true, icon: HiOutlineClipboardList, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Resolved', value: s.resolved || 0, change: `${s.resolutionRate || 0}% rate`, up: true, icon: HiOutlineCheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Avg. Resolution Time', value: `${s.avgResolutionDays || 0}d`, change: 'days average', up: true, icon: HiOutlineClock, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Rejection Rate', value: `${s.totalComplaints > 0 ? Math.round((s.rejected / s.totalComplaints) * 100) : 0}%`, change: `${s.rejected || 0} rejected`, up: true, icon: HiOutlineXCircle, color: 'text-red-600', bg: 'bg-red-100' },
  ];

  const priorityColorMap = { 'High': 'bg-red-500', 'Medium': 'bg-amber-500', 'Low': 'bg-green-500' };
  const priorityTextMap = { 'High': 'text-red-600', 'Medium': 'text-amber-600', 'Low': 'text-green-600' };
  const categoryColorMap = { 'Admin': 'bg-blue-500', 'Academic': 'bg-purple-500', 'Hostel': 'bg-teal-500', 'Library': 'bg-amber-500', 'Transport': 'bg-red-500', 'Other': 'bg-gray-500' };

  const maxBarValue = monthlyData.length > 0 ? Math.max(...monthlyData.map(d => d.received), 1) : 1;
  const totalForDonut = s.totalComplaints || 1;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fade-in">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Reports & Analytics</h2>
          <p className="text-sm text-gray-400 mt-0.5">Data-driven insights into complaint management</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white border border-gray-200 rounded-xl overflow-hidden">
            {['weekly', 'monthly', 'yearly'].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 text-xs font-semibold capitalize transition-all duration-200 ${
                  selectedPeriod === period ? 'bg-teal-600 text-white' : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-teal-700 transition-all shadow-sm hover:shadow-md"
            id="admin-export-report-btn"
          >
            <HiOutlineDocumentDownload className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
        {summaryStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className={`bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 animate-slide-up opacity-0 stagger-${index + 1}`}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
                </div>
                <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                <HiOutlineArrowUp className="w-3 h-3 text-green-500" />
                <span className="text-xs font-medium text-green-600">{stat.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Complaint Trend */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-gray-800">Monthly Complaint Trend</h3>
              <p className="text-xs text-gray-400 mt-0.5">Complaints received vs resolved</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-teal-500" /> Received</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-cyan-300" /> Resolved</span>
            </div>
          </div>
          <div className="p-6">
            {monthlyData.length > 0 ? (
              <div className="flex items-end gap-3 h-48">
                {monthlyData.map((data) => (
                  <div key={`${data.month}-${data.year}`} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex gap-1 items-end" style={{ height: '160px' }}>
                      <div
                        className="flex-1 bg-gradient-to-t from-teal-500 to-teal-400 rounded-t-lg transition-all duration-700 hover:from-teal-600 hover:to-teal-500 cursor-pointer relative group"
                        style={{ height: `${(data.received / maxBarValue) * 100}%` }}
                      >
                        <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{data.received}</div>
                      </div>
                      <div
                        className="flex-1 bg-gradient-to-t from-cyan-300 to-cyan-200 rounded-t-lg transition-all duration-700 hover:from-cyan-400 hover:to-cyan-300 cursor-pointer relative group"
                        style={{ height: `${(data.resolved / maxBarValue) * 100}%` }}
                      >
                        <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{data.resolved}</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-gray-400 mt-1">{data.month}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center h-48 text-gray-400 text-sm">No monthly data yet</div>
            )}
          </div>
        </div>

        {/* Priority Distribution */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-base font-bold text-gray-800">Priority Distribution</h3>
            <p className="text-xs text-gray-400 mt-0.5">Complaints by priority level</p>
          </div>
          <div className="p-6">
            <div className="flex justify-center mb-6">
              <div className="relative w-36 h-36">
                <svg viewBox="0 0 36 36" className="w-36 h-36 -rotate-90">
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#f3f4f6" strokeWidth="4" />
                  {priorityStats.map((item, i) => {
                    const offset = priorityStats.slice(0, i).reduce((sum, p) => sum + p.percentage, 0);
                    return (
                      <circle key={item.priority} cx="18" cy="18" r="14" fill="none"
                        stroke={item.priority === 'High' ? '#ef4444' : item.priority === 'Medium' ? '#f59e0b' : '#22c55e'}
                        strokeWidth="4"
                        strokeDasharray={`${item.percentage} ${100 - item.percentage}`}
                        strokeDashoffset={`${-offset}`}
                        strokeLinecap="round"
                      />
                    );
                  })}
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <p className="text-2xl font-bold text-gray-800">{s.totalComplaints || 0}</p>
                  <p className="text-[10px] text-gray-400 font-medium">Total</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              {priorityStats.length > 0 ? priorityStats.map((item) => (
                <div key={item.priority} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${priorityColorMap[item.priority] || 'bg-gray-500'}`} />
                    <span className="text-sm font-medium text-gray-700">{item.priority}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-gray-800">{item.count}</span>
                    <span className={`text-xs font-semibold ${priorityTextMap[item.priority] || 'text-gray-600'}`}>{item.percentage}%</span>
                  </div>
                </div>
              )) : (
                <p className="text-sm text-gray-400 text-center">No data yet</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Category Performance Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in" style={{ animationDelay: '0.4s' }}>
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-base font-bold text-gray-800">Category Breakdown</h3>
          <p className="text-xs text-gray-400 mt-0.5">Complaints by category</p>
        </div>
        {categoryBreakdown.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50/80">
                  <th className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-center text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Count</th>
                  <th className="px-6 py-3 text-center text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Percentage</th>
                  <th className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Distribution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {categoryBreakdown.map((cat) => (
                  <tr key={cat.name} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${categoryColorMap[cat.name] || 'bg-gray-500'}`} />
                        <span className="text-sm font-medium text-gray-700">{cat.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 text-center text-sm font-bold text-gray-800">{cat.count}</td>
                    <td className="px-6 py-3.5 text-center">
                      <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{cat.percentage}%</span>
                    </td>
                    <td className="px-6 py-3.5">
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${categoryColorMap[cat.name] || 'bg-gray-500'}`} style={{ width: `${cat.percentage}%` }} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-12 text-center text-gray-400 text-sm">No category data yet</div>
        )}
      </div>

      {/* Monthly Reports Table */}
      {monthlyData.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-base font-bold text-gray-800">Monthly Reports</h3>
            <p className="text-xs text-gray-400 mt-0.5">Detailed monthly breakdown</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50/80">
                  <th className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Month</th>
                  <th className="px-6 py-3 text-center text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Received</th>
                  <th className="px-6 py-3 text-center text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Resolved</th>
                  <th className="px-6 py-3 text-center text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Pending</th>
                  <th className="px-6 py-3 text-center text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Rejected</th>
                  <th className="px-6 py-3 text-center text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Resolution Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {monthlyData.map((data) => (
                  <tr key={`${data.month}-${data.year}`} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-2">
                        <HiOutlineCalendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-semibold text-gray-700">{data.month} {data.year}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 text-center text-sm font-bold text-gray-800">{data.received}</td>
                    <td className="px-6 py-3.5 text-center text-sm font-semibold text-green-600">{data.resolved}</td>
                    <td className="px-6 py-3.5 text-center text-sm font-semibold text-amber-600">{data.pending}</td>
                    <td className="px-6 py-3.5 text-center text-sm font-semibold text-red-500">{data.rejected}</td>
                    <td className="px-6 py-3.5 text-center">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        data.received > 0 && Math.round((data.resolved / data.received) * 100) >= 75 ? 'bg-green-100 text-green-700' :
                        data.received > 0 && Math.round((data.resolved / data.received) * 100) >= 50 ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {data.received > 0 ? Math.round((data.resolved / data.received) * 100) : 0}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Average Resolution Highlight */}
      <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-6 border border-teal-100 animate-fade-in" style={{ animationDelay: '0.6s' }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-teal-600 uppercase tracking-wider">Average Resolution Time</p>
            <p className="text-3xl font-bold text-teal-800 mt-1">{s.avgResolutionDays || 0} days</p>
            <p className="text-sm text-teal-600 mt-1">Based on {s.resolved || 0} resolved complaints</p>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white shadow-lg">
            <HiOutlineTrendingUp className="w-8 h-8" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
