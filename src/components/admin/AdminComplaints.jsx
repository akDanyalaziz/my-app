import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  HiOutlineSearch,
  HiOutlineFilter,
  HiOutlineEye,
  HiOutlineClock,
  HiOutlineExclamationCircle,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineX,
  HiOutlineChatAlt2,
  HiOutlineRefresh,
  HiOutlineTrash,
} from 'react-icons/hi';

const AdminComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [adminRemark, setAdminRemark] = useState('');
  const [newStatus, setNewStatus] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:3000/api/complaints/all', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        setComplaints(response.data.complaints);
      }
    } catch (error) {
      console.error('Failed to fetch complaints:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const filteredComplaints = complaints.filter(c => {
    const statusMatch = filterStatus === 'all' || c.status.toLowerCase().replace(' ', '-') === filterStatus;
    const categoryMatch = filterCategory === 'all' || c.category.toLowerCase() === filterCategory;
    const priorityMatch = filterPriority === 'all' || c.priority.toLowerCase() === filterPriority;
    const searchMatch = searchQuery === '' ||
      c.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.userId?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.complaintId?.toLowerCase().includes(searchQuery.toLowerCase());
    return statusMatch && categoryMatch && priorityMatch && searchMatch;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending': return <HiOutlineClock className="w-4 h-4" />;
      case 'In Progress': return <HiOutlineExclamationCircle className="w-4 h-4" />;
      case 'Resolved': return <HiOutlineCheckCircle className="w-4 h-4" />;
      case 'Rejected': return <HiOutlineXCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'In Progress': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Resolved': return 'bg-green-100 text-green-700 border-green-200';
      case 'Rejected': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityDot = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-500';
      case 'Medium': return 'bg-amber-500';
      case 'Low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const handleUpdateComplaint = async () => {
    if (!selectedComplaint) return;
    setActionLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        `http://localhost:3000/api/complaints/${selectedComplaint._id}`,
        { status: newStatus, remark: adminRemark },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        // Update local state
        setComplaints(complaints.map(c =>
          c._id === selectedComplaint._id ? response.data.complaint : c
        ));
        setMessage({ type: 'success', text: `Complaint ${selectedComplaint.complaintId} updated successfully!` });
        setSelectedComplaint(null);
        setAdminRemark('');
        setNewStatus('');
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update complaint' });
    } finally {
      setActionLoading(false);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const handleDeleteComplaint = async (id, complaintId) => {
    if (!window.confirm(`Are you sure you want to delete complaint ${complaintId}?`)) return;
    try {
      const token = localStorage.getItem('token');
      const response = await axios.delete(`http://localhost:3000/api/complaints/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        setComplaints(complaints.filter(c => c._id !== id));
        setMessage({ type: 'success', text: `Complaint ${complaintId} deleted.` });
        if (selectedComplaint?._id === id) setSelectedComplaint(null);
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to delete complaint' });
    }
    setTimeout(() => setMessage(null), 3000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center animate-pulse">
            <HiOutlineExclamationCircle className="w-5 h-5 text-white" />
          </div>
          <p className="text-sm text-gray-400 font-medium">Loading complaints...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Toast */}
      {message && (
        <div className={`fixed top-20 right-6 z-[200] px-5 py-3 rounded-xl shadow-lg text-sm font-semibold animate-fade-in ${
          message.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
        }`}>
          {message.text}
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fade-in">
        <div>
          <h2 className="text-xl font-bold text-gray-800">All Complaints</h2>
          <p className="text-sm text-gray-400 mt-0.5">Manage, review and resolve student complaints</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-400">
            Showing {filteredComplaints.length} of {complaints.length} complaints
          </span>
          <button
            onClick={fetchComplaints}
            className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-all duration-200"
          >
            <HiOutlineRefresh className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="flex items-center bg-gray-50 rounded-xl px-3 py-2 border border-gray-200 flex-1 focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-500/10 transition-all">
            <HiOutlineSearch className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, student name, or ID..."
              className="flex-1 bg-transparent border-none outline-none text-sm ml-2 text-gray-700 placeholder:text-gray-400"
              id="admin-complaints-search"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <HiOutlineFilter className="w-4 h-4 text-gray-400" />
            <div className="flex items-center gap-1">
              {['all', 'pending', 'in-progress', 'resolved', 'rejected'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all duration-200 ${
                    filterStatus === status ? 'bg-teal-600 text-white shadow-sm' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {status === 'all' ? 'All' : status.replace('-', ' ')}
                </button>
              ))}
            </div>
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-100 text-gray-600 border-none outline-none cursor-pointer hover:bg-gray-200 transition-all">
              <option value="all">All Categories</option>
              <option value="academic">Academic</option>
              <option value="admin">Admin</option>
              <option value="hostel">Hostel</option>
              <option value="transport">Transport</option>
              <option value="library">Library</option>
              <option value="other">Other</option>
            </select>
            <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-100 text-gray-600 border-none outline-none cursor-pointer hover:bg-gray-200 transition-all">
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Complaints List */}
      <div className="space-y-3">
        {filteredComplaints.map((complaint, index) => (
          <div
            key={complaint._id}
            className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md hover:border-gray-200 transition-all duration-300 cursor-pointer animate-slide-up opacity-0 stagger-${Math.min(index + 1, 6)}`}
            onClick={() => {
              setSelectedComplaint(complaint);
              setNewStatus(complaint.status);
            }}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-start gap-4 flex-1">
                <div className={`w-2 h-2 rounded-full mt-2 ${getPriorityDot(complaint.priority)}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-teal-600">{complaint.complaintId}</span>
                    <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md border ${getStatusStyle(complaint.status)}`}>
                      {getStatusIcon(complaint.status)}
                      {complaint.status}
                    </span>
                    <span className="text-[11px] font-medium bg-gray-100 text-gray-500 px-2 py-0.5 rounded-md">
                      {complaint.priority}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-gray-800 mt-1">{complaint.title}</h4>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-1">{complaint.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400 flex-shrink-0">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-gray-600">{complaint.userId?.name || 'Unknown'}</p>
                  <p className="text-[11px] text-gray-400">{complaint.userId?.registrationNo || ''}</p>
                </div>
                <span className="bg-gray-100 px-2 py-1 rounded-md font-medium text-gray-500">{complaint.category}</span>
                <span>{new Date(complaint.createdAt).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDeleteComplaint(complaint._id, complaint.complaintId); }}
                  className="p-1.5 rounded-lg hover:bg-red-100 text-gray-400 hover:text-red-600 transition-colors"
                >
                  <HiOutlineTrash className="w-4 h-4" />
                </button>
              </div>
            </div>
            {complaint.remarks && complaint.remarks.length > 0 && (
              <div className="mt-3 flex items-center gap-2 pl-6">
                <HiOutlineChatAlt2 className="w-3.5 h-3.5 text-teal-500" />
                <span className="text-[11px] text-teal-600 font-medium">{complaint.remarks.length} admin remark(s)</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredComplaints.length === 0 && !loading && (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
          <HiOutlineExclamationCircle className="w-12 h-12 text-gray-300 mx-auto" />
          <p className="text-sm font-semibold text-gray-500 mt-3">No complaints found</p>
          <p className="text-xs text-gray-400 mt-1">Try adjusting your filters or wait for students to submit complaints</p>
        </div>
      )}

      {/* Complaint Detail & Action Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 animate-slide-up overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-teal-600 to-cyan-600 flex-shrink-0">
              <div>
                <p className="text-xs font-bold text-teal-100">{selectedComplaint.complaintId}</p>
                <h3 className="text-lg font-bold text-white">{selectedComplaint.title}</h3>
              </div>
              <button
                onClick={() => { setSelectedComplaint(null); setAdminRemark(''); setNewStatus(''); }}
                className="p-1.5 rounded-lg hover:bg-white/20 text-white transition-colors"
              >
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto flex-1">
              {/* Student Info */}
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-300 to-cyan-500 flex items-center justify-center text-teal-900 font-bold text-sm">
                  {selectedComplaint.userId?.name?.charAt(0) || 'S'}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{selectedComplaint.userId?.name || 'Unknown'}</p>
                  <p className="text-[11px] text-gray-400">
                    {selectedComplaint.userId?.registrationNo || ''} • {selectedComplaint.userId?.email || ''} • Submitted {new Date(selectedComplaint.createdAt).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                  </p>
                </div>
              </div>

              {/* Status, Category, Priority */}
              <div className="flex items-center gap-3 flex-wrap">
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border ${getStatusStyle(selectedComplaint.status)}`}>
                  {getStatusIcon(selectedComplaint.status)}
                  {selectedComplaint.status}
                </span>
                <span className="text-xs bg-gray-100 text-gray-500 px-2.5 py-1.5 rounded-lg font-medium">{selectedComplaint.category}</span>
                <span className="flex items-center gap-1.5 text-xs font-medium">
                  <span className={`w-2 h-2 rounded-full ${getPriorityDot(selectedComplaint.priority)}`} />
                  {selectedComplaint.priority} Priority
                </span>
              </div>

              {/* Description */}
              <div>
                <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider mb-1">Description</p>
                <p className="text-sm text-gray-600 leading-relaxed">{selectedComplaint.description}</p>
              </div>

              {/* Previous Remarks */}
              {selectedComplaint.remarks && selectedComplaint.remarks.length > 0 && (
                <div>
                  <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider mb-2">Previous Remarks</p>
                  <div className="space-y-2">
                    {selectedComplaint.remarks.map((remark, idx) => (
                      <div key={idx} className="bg-teal-50 rounded-xl p-3 border border-teal-100">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-semibold text-teal-700">{remark.by}</span>
                          <span className="text-[10px] text-teal-500">
                            {new Date(remark.createdAt).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                          </span>
                        </div>
                        <p className="text-sm text-teal-800">{remark.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Admin Action Section */}
              <div className="border-t border-gray-100 pt-5">
                <h4 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <HiOutlineChatAlt2 className="w-4 h-4 text-teal-600" />
                  Admin Action
                </h4>
                <div className="mb-4">
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Update Status</label>
                  <div className="flex flex-wrap gap-2">
                    {['Pending', 'In Progress', 'Resolved', 'Rejected'].map((status) => (
                      <button
                        key={status}
                        onClick={() => setNewStatus(status)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                          newStatus === status ? 'bg-teal-600 text-white shadow-sm' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Add Remark / Comment</label>
                  <textarea
                    value={adminRemark}
                    onChange={(e) => setAdminRemark(e.target.value)}
                    rows="3"
                    placeholder="Write your remarks or feedback for the student..."
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between flex-shrink-0">
              <button
                onClick={() => { setSelectedComplaint(null); setAdminRemark(''); setNewStatus(''); }}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-200 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateComplaint}
                disabled={actionLoading}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-teal-600 text-white hover:bg-teal-700 transition-all shadow-sm hover:shadow-md flex items-center gap-2 disabled:opacity-50"
                id="admin-update-complaint-btn"
              >
                <HiOutlineCheckCircle className="w-4 h-4" />
                {actionLoading ? 'Updating...' : 'Update Complaint'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminComplaints;
