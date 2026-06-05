import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  HiOutlinePlus,
  HiOutlineSearch,
  HiOutlineFilter,
  HiOutlineEye,
  HiOutlineClock,
  HiOutlineExclamationCircle,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineX,
  HiOutlinePhotograph,
  HiOutlineRefresh,
} from 'react-icons/hi';

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNewForm, setShowNewForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // New complaint form
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    priority: '',
  });

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:3000/api/complaints/my', {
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

  const handleSubmitComplaint = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:3000/api/complaints', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        setMessage({ type: 'success', text: 'Complaint submitted successfully!' });
        setShowNewForm(false);
        setFormData({ title: '', description: '', category: '', priority: '' });
        fetchComplaints(); // Refresh list
      }
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.error || 'Failed to submit complaint' });
    } finally {
      setSubmitLoading(false);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const filteredComplaints = filterStatus === 'all'
    ? complaints
    : complaints.filter(c => c.status.toLowerCase().replace(' ', '-') === filterStatus);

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

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center animate-pulse">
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
          <h2 className="text-xl font-bold text-gray-800">My Complaints</h2>
          <p className="text-sm text-gray-400 mt-0.5">Manage and track all your submitted complaints</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchComplaints}
            className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-all"
          >
            <HiOutlineRefresh className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowNewForm(true)}
            className="inline-flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-700 transition-all duration-200 shadow-sm hover:shadow-md"
            id="complaints-new-btn"
          >
            <HiOutlinePlus className="w-4 h-4" />
            New Complaint
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-3 animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="flex items-center bg-white rounded-xl px-3 py-2 border border-gray-200 flex-1 focus-within:border-green-400 focus-within:ring-2 focus-within:ring-green-500/10 transition-all">
          <HiOutlineSearch className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search complaints..."
            className="flex-1 bg-transparent border-none outline-none text-sm ml-2 text-gray-700 placeholder:text-gray-400"
            id="complaints-search"
          />
        </div>
        <div className="flex items-center gap-2">
          <HiOutlineFilter className="w-4 h-4 text-gray-400" />
          {['all', 'pending', 'in-progress', 'resolved', 'rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all duration-200 ${
                filterStatus === status
                  ? 'bg-green-600 text-white shadow-sm'
                  : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {status === 'all' ? 'All' : status.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Complaints List */}
      <div className="space-y-3">
        {filteredComplaints.map((complaint, index) => (
          <div
            key={complaint._id}
            className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md hover:border-gray-200 transition-all duration-300 cursor-pointer animate-slide-up opacity-0 stagger-${Math.min(index + 1, 6)}`}
            onClick={() => setSelectedComplaint(complaint)}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-start gap-4 flex-1">
                <div className={`w-2 h-2 rounded-full mt-2 ${getPriorityDot(complaint.priority)}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-green-600">{complaint.complaintId}</span>
                    <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md border ${getStatusStyle(complaint.status)}`}>
                      {getStatusIcon(complaint.status)}
                      {complaint.status}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-gray-800 mt-1">{complaint.title}</h4>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-1">{complaint.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400 flex-shrink-0">
                <span className="bg-gray-100 px-2 py-1 rounded-md font-medium text-gray-500">{complaint.category}</span>
                <span>{new Date(complaint.createdAt).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}</span>
                <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-green-600 transition-colors">
                  <HiOutlineEye className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Complaints */}
      {filteredComplaints.length === 0 && !loading && (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
          <HiOutlineExclamationCircle className="w-12 h-12 text-gray-300 mx-auto" />
          <p className="text-sm font-semibold text-gray-500 mt-3">No complaints found</p>
          <p className="text-xs text-gray-400 mt-1">Submit your first complaint using the button above</p>
        </div>
      )}

      {/* New Complaint Modal */}
      {showNewForm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 animate-slide-up overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-green-600 to-emerald-600">
              <h3 className="text-lg font-bold text-white">Submit New Complaint</h3>
              <button onClick={() => setShowNewForm(false)} className="p-1.5 rounded-lg hover:bg-white/20 text-white transition-colors">
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmitComplaint} className="p-6 space-y-4" id="new-complaint-form">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Brief title of your complaint"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
                <textarea
                  rows="4"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe your issue in detail..."
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 transition-all resize-none"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 transition-all bg-white"
                    required
                  >
                    <option value="">Select category</option>
                    <option value="Academic">Academic</option>
                    <option value="Admin">Administrative</option>
                    <option value="Hostel">Hostel</option>
                    <option value="Library">Library</option>
                    <option value="Transport">Transport</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 transition-all bg-white"
                    required
                  >
                    <option value="">Select priority</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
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
                  disabled={submitLoading}
                  className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-green-600 text-white hover:bg-green-700 transition-all shadow-sm hover:shadow-md disabled:opacity-50"
                  id="submit-complaint-btn"
                >
                  {submitLoading ? 'Submitting...' : 'Submit Complaint'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Complaint Detail Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 animate-slide-up overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-green-600">{selectedComplaint.complaintId}</p>
                <h3 className="text-lg font-bold text-gray-800">{selectedComplaint.title}</h3>
              </div>
              <button onClick={() => setSelectedComplaint(null)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border ${getStatusStyle(selectedComplaint.status)}`}>
                  {getStatusIcon(selectedComplaint.status)}
                  {selectedComplaint.status}
                </span>
                <span className="text-xs bg-gray-100 text-gray-500 px-2.5 py-1 rounded-lg font-medium">{selectedComplaint.category}</span>
                <span className="flex items-center gap-1.5 text-xs">
                  <span className={`w-2 h-2 rounded-full ${getPriorityDot(selectedComplaint.priority)}`} />
                  {selectedComplaint.priority} Priority
                </span>
              </div>
              <div>
                <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider mb-1">Description</p>
                <p className="text-sm text-gray-600 leading-relaxed">{selectedComplaint.description}</p>
              </div>
              {selectedComplaint.remarks && selectedComplaint.remarks.length > 0 && (
                <div>
                  <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider mb-2">Admin Remarks</p>
                  {selectedComplaint.remarks.map((remark, idx) => (
                    <div key={idx} className="bg-green-50 rounded-xl p-4 border border-green-100 mb-2">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-[11px] text-green-600 font-semibold">{remark.by}</p>
                        <p className="text-[10px] text-green-500">
                          {new Date(remark.createdAt).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                        </p>
                      </div>
                      <p className="text-sm text-green-800">{remark.text}</p>
                    </div>
                  ))}
                </div>
              )}
              <div className="text-xs text-gray-400">
                Submitted on {new Date(selectedComplaint.createdAt).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
              </div>
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setSelectedComplaint(null)}
                className="px-5 py-2 rounded-xl text-sm font-semibold bg-green-600 text-white hover:bg-green-700 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Complaints;
