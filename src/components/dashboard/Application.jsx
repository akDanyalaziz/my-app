import React, { useState } from 'react';
import {
  HiOutlineDocumentText,
  HiOutlinePlus,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineX,
  HiOutlineExclamationCircle,
  HiOutlineCalendar,
} from 'react-icons/hi';

const Application = () => {
  const [showNewForm, setShowNewForm] = useState(false);

  const applications = [
    { id: 'APP-001', title: 'Leave Application', type: 'Leave', description: 'Request for 3 days leave due to family emergency from Apr 10 to Apr 12, 2026.', status: 'Approved', date: 'Apr 01, 2026' },
    { id: 'APP-002', title: 'Course Change Request', type: 'Academic', description: 'Request to change elective from CS-410 to CS-415 for Spring Semester.', status: 'Pending', date: 'Apr 03, 2026' },
    { id: 'APP-003', title: 'Hostel Room Transfer', type: 'Hostel', description: 'Request to transfer from Room 305, Block C to Block A due to maintenance issues.', status: 'Under Review', date: 'Mar 28, 2026' },
    { id: 'APP-004', title: 'Fee Concession Request', type: 'Financial', description: 'Application for merit-based fee concession for Spring 2026 semester.', status: 'Rejected', date: 'Mar 20, 2026' },
    { id: 'APP-005', title: 'Internship NOC', type: 'Academic', description: 'Request for No Objection Certificate for summer internship at Tech Corp.', status: 'Approved', date: 'Mar 15, 2026' },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Approved': return 'bg-green-100 text-green-700 border-green-200';
      case 'Pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Under Review': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Rejected': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Approved': return <HiOutlineCheckCircle className="w-4 h-4" />;
      case 'Pending': return <HiOutlineClock className="w-4 h-4" />;
      case 'Under Review': return <HiOutlineExclamationCircle className="w-4 h-4" />;
      case 'Rejected': return <HiOutlineXCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Leave': return 'bg-purple-100 text-purple-600';
      case 'Academic': return 'bg-blue-100 text-blue-600';
      case 'Hostel': return 'bg-teal-100 text-teal-600';
      case 'Financial': return 'bg-amber-100 text-amber-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fade-in">
        <div>
          <h2 className="text-xl font-bold text-gray-800">My Applications</h2>
          <p className="text-sm text-gray-400 mt-0.5">Submit and track your applications</p>
        </div>
        <button
          onClick={() => setShowNewForm(true)}
          className="inline-flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-700 transition-all duration-200 shadow-sm hover:shadow-md"
          id="application-new-btn"
        >
          <HiOutlinePlus className="w-4 h-4" />
          New Application
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
        {[
          { label: 'Total', count: 5, color: 'bg-gray-100 text-gray-700' },
          { label: 'Approved', count: 2, color: 'bg-green-100 text-green-700' },
          { label: 'Pending', count: 2, color: 'bg-amber-100 text-amber-700' },
          { label: 'Rejected', count: 1, color: 'bg-red-100 text-red-700' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-gray-800">{stat.count}</p>
            <p className={`text-xs font-semibold mt-1 px-2 py-0.5 rounded-full inline-block ${stat.color}`}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Applications List */}
      <div className="space-y-3">
        {applications.map((app, index) => (
          <div
            key={app.id}
            className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-all duration-300 animate-slide-up opacity-0 stagger-${Math.min(index + 1, 6)}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center flex-shrink-0">
                  <HiOutlineDocumentText className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-sm font-bold text-gray-800">{app.title}</h4>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${getTypeColor(app.type)}`}>
                      {app.type}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2">{app.description}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-[11px] text-gray-400 flex items-center gap-1">
                      <HiOutlineCalendar className="w-3 h-3" />
                      {app.date}
                    </span>
                    <span className="text-[11px] text-gray-300 font-medium">{app.id}</span>
                  </div>
                </div>
              </div>
              <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg border flex-shrink-0 ${getStatusStyle(app.status)}`}>
                {getStatusIcon(app.status)}
                {app.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* New Application Modal */}
      {showNewForm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 animate-slide-up overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-green-600 to-emerald-600">
              <h3 className="text-lg font-bold text-white">Submit New Application</h3>
              <button
                onClick={() => setShowNewForm(false)}
                className="p-1.5 rounded-lg hover:bg-white/20 text-white transition-colors"
              >
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>
            <form className="p-6 space-y-4" id="new-application-form">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Application Title</label>
                <input
                  type="text"
                  placeholder="e.g., Leave Application, Course Change Request"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Application Type</label>
                <select className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 transition-all bg-white">
                  <option value="">Select type</option>
                  <option value="leave">Leave</option>
                  <option value="academic">Academic</option>
                  <option value="hostel">Hostel</option>
                  <option value="financial">Financial</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
                <textarea
                  rows="5"
                  placeholder="Provide details about your application..."
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 transition-all resize-none"
                />
              </div>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewForm(false)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-100 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-green-600 text-white hover:bg-green-700 transition-all shadow-sm hover:shadow-md"
                  id="submit-application-btn"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Application;
