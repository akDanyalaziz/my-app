import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  HiOutlineUserGroup,
  HiOutlineSearch,
  HiOutlineFilter,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineTrash,
  HiOutlineClock,
  HiOutlineEye,
  HiOutlineX,
  HiOutlineRefresh,
  HiOutlineShieldCheck,
  HiOutlineExclamationCircle,
  HiOutlineIdentification,
  HiOutlineAcademicCap,
  HiOutlineMail,
  HiOutlineCalendar,
} from 'react-icons/hi';

const AdminStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);
  const [message, setMessage] = useState(null);

  // Fetch students from backend
  const fetchStudents = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:3000/api/auth/students', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        setStudents(response.data.students);
      }
    } catch (error) {
      console.error('Failed to fetch students:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Approve student
  const handleApprove = async (id) => {
    setActionLoading(id);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(`http://localhost:3000/api/auth/students/${id}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        setStudents(students.map(s => s._id === id ? { ...s, status: 'active' } : s));
        setMessage({ type: 'success', text: 'Student approved successfully!' });
        if (selectedStudent?._id === id) {
          setSelectedStudent({ ...selectedStudent, status: 'active' });
        }
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to approve student' });
    } finally {
      setActionLoading(null);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  // Reject student
  const handleReject = async (id) => {
    setActionLoading(id);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(`http://localhost:3000/api/auth/students/${id}/reject`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        setStudents(students.map(s => s._id === id ? { ...s, status: 'rejected' } : s));
        setMessage({ type: 'success', text: 'Student registration rejected.' });
        if (selectedStudent?._id === id) {
          setSelectedStudent({ ...selectedStudent, status: 'rejected' });
        }
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to reject student' });
    } finally {
      setActionLoading(null);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  // Delete student
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    setActionLoading(id);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.delete(`http://localhost:3000/api/auth/students/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        setStudents(students.filter(s => s._id !== id));
        setMessage({ type: 'success', text: 'Student deleted successfully.' });
        if (selectedStudent?._id === id) {
          setSelectedStudent(null);
        }
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to delete student' });
    } finally {
      setActionLoading(null);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  // Filter and search
  const filteredStudents = students.filter(s => {
    const statusMatch = filterStatus === 'all' || s.status === filterStatus;
    const searchMatch = searchQuery === '' ||
      s.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.registrationNo?.toLowerCase().includes(searchQuery.toLowerCase());
    return statusMatch && searchMatch;
  });

  const pendingCount = students.filter(s => s.status === 'pending').length;
  const activeCount = students.filter(s => s.status === 'active').length;
  const rejectedCount = students.filter(s => s.status === 'rejected').length;

  const getStatusStyle = (status) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'active': return 'bg-green-100 text-green-700 border-green-200';
      case 'rejected': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <HiOutlineClock className="w-4 h-4" />;
      case 'active': return <HiOutlineCheckCircle className="w-4 h-4" />;
      case 'rejected': return <HiOutlineXCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center animate-pulse">
            <HiOutlineUserGroup className="w-5 h-5 text-white" />
          </div>
          <p className="text-sm text-gray-400 font-medium">Loading students...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Toast Message */}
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
          <h2 className="text-xl font-bold text-gray-800">Student Registrations</h2>
          <p className="text-sm text-gray-400 mt-0.5">Manage student accounts and approve registrations</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-400">
            {filteredStudents.length} of {students.length} students
          </span>
          <button
            onClick={fetchStudents}
            className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-all duration-200"
          >
            <HiOutlineRefresh className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Mini Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
        {[
          { label: 'Total Students', count: students.length, color: 'bg-blue-100 text-blue-700', icon: HiOutlineUserGroup, iconBg: 'from-blue-500 to-blue-600' },
          { label: 'Pending Approval', count: pendingCount, color: 'bg-amber-100 text-amber-700', icon: HiOutlineClock, iconBg: 'from-amber-500 to-orange-500' },
          { label: 'Active', count: activeCount, color: 'bg-green-100 text-green-700', icon: HiOutlineCheckCircle, iconBg: 'from-teal-500 to-cyan-600' },
          { label: 'Rejected', count: rejectedCount, color: 'bg-red-100 text-red-700', icon: HiOutlineXCircle, iconBg: 'from-red-500 to-rose-600' },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className={`bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 animate-slide-up opacity-0 stagger-${index + 1}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800 mt-1">{stat.count}</p>
                </div>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.iconBg} flex items-center justify-center text-white shadow-md`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center bg-gray-50 rounded-xl px-3 py-2 border border-gray-200 flex-1 focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-500/10 transition-all">
            <HiOutlineSearch className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, or registration no..."
              className="flex-1 bg-transparent border-none outline-none text-sm ml-2 text-gray-700 placeholder:text-gray-400"
              id="admin-students-search"
            />
          </div>
          <div className="flex items-center gap-2">
            <HiOutlineFilter className="w-4 h-4 text-gray-400" />
            {['all', 'pending', 'active', 'rejected'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all duration-200 ${
                  filterStatus === status
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {status === 'all' ? `All (${students.length})` : `${status} (${
                  status === 'pending' ? pendingCount :
                  status === 'active' ? activeCount : rejectedCount
                })`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Students List */}
      <div className="space-y-3">
        {filteredStudents.map((student, index) => (
          <div
            key={student._id}
            className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md hover:border-gray-200 transition-all duration-300 animate-slide-up opacity-0 stagger-${Math.min(index + 1, 6)}`}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-4 flex-1">
                {/* Avatar */}
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-teal-300 to-cyan-500 flex items-center justify-center text-teal-900 font-bold text-sm shadow-md flex-shrink-0">
                  {student.name ? student.name.charAt(0).toUpperCase() : 'S'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-sm font-semibold text-gray-800">{student.name}</h4>
                    <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md border ${getStatusStyle(student.status)}`}>
                      {getStatusIcon(student.status)}
                      {student.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <HiOutlineMail className="w-3 h-3" />
                      {student.email}
                    </span>
                    {student.registrationNo && (
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <HiOutlineIdentification className="w-3 h-3" />
                        {student.registrationNo}
                      </span>
                    )}
                    {student.university && (
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <HiOutlineAcademicCap className="w-3 h-3" />
                        {student.university}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => setSelectedStudent(student)}
                  className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-teal-600 transition-colors"
                  title="View Details"
                >
                  <HiOutlineEye className="w-4 h-4" />
                </button>
                {student.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleApprove(student._id)}
                      disabled={actionLoading === student._id}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-green-100 text-green-700 hover:bg-green-200 transition-all disabled:opacity-50"
                      title="Approve"
                    >
                      <HiOutlineCheckCircle className="w-3.5 h-3.5" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(student._id)}
                      disabled={actionLoading === student._id}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-100 text-red-700 hover:bg-red-200 transition-all disabled:opacity-50"
                      title="Reject"
                    >
                      <HiOutlineXCircle className="w-3.5 h-3.5" />
                      Reject
                    </button>
                  </>
                )}
                {student.status === 'rejected' && (
                  <button
                    onClick={() => handleApprove(student._id)}
                    disabled={actionLoading === student._id}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-green-100 text-green-700 hover:bg-green-200 transition-all disabled:opacity-50"
                    title="Approve"
                  >
                    <HiOutlineCheckCircle className="w-3.5 h-3.5" />
                    Approve
                  </button>
                )}
                <button
                  onClick={() => handleDelete(student._id)}
                  disabled={actionLoading === student._id}
                  className="p-2 rounded-lg hover:bg-red-100 text-gray-400 hover:text-red-600 transition-colors disabled:opacity-50"
                  title="Delete"
                >
                  <HiOutlineTrash className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredStudents.length === 0 && !loading && (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
          <HiOutlineUserGroup className="w-12 h-12 text-gray-300 mx-auto" />
          <p className="text-sm font-semibold text-gray-500 mt-3">No students found</p>
          <p className="text-xs text-gray-400 mt-1">
            {filterStatus !== 'all' ? 'Try adjusting your filters' : 'No students have registered yet'}
          </p>
        </div>
      )}

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 animate-slide-up overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-teal-600 to-cyan-600">
              <div>
                <p className="text-xs font-bold text-teal-100">Student Details</p>
                <h3 className="text-lg font-bold text-white">{selectedStudent.name}</h3>
              </div>
              <button
                onClick={() => setSelectedStudent(null)}
                className="p-1.5 rounded-lg hover:bg-white/20 text-white transition-colors"
              >
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              {/* Status Badge */}
              <div className="flex items-center gap-2">
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border ${getStatusStyle(selectedStudent.status)}`}>
                  {getStatusIcon(selectedStudent.status)}
                  {selectedStudent.status}
                </span>
              </div>

              {/* Details Grid */}
              <div className="space-y-3">
                {[
                  { label: 'Full Name', value: selectedStudent.name, icon: HiOutlineUserGroup },
                  { label: 'Email', value: selectedStudent.email, icon: HiOutlineMail },
                  { label: 'Registration No', value: selectedStudent.registrationNo || 'N/A', icon: HiOutlineIdentification },
                  { label: 'University', value: selectedStudent.university || 'N/A', icon: HiOutlineAcademicCap },
                  { label: 'Registered On', value: selectedStudent.createdAt ? new Date(selectedStudent.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A', icon: HiOutlineCalendar },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-3 bg-gray-50 rounded-xl p-3">
                      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Icon className="w-4 h-4 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider">{item.label}</p>
                        <p className="text-sm font-medium text-gray-700 mt-0.5">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              <button
                onClick={() => setSelectedStudent(null)}
                className="px-5 py-2 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-200 transition-all"
              >
                Close
              </button>
              <div className="flex items-center gap-2">
                {selectedStudent.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleReject(selectedStudent._id)}
                      disabled={actionLoading === selectedStudent._id}
                      className="px-4 py-2 rounded-xl text-sm font-semibold bg-red-100 text-red-700 hover:bg-red-200 transition-all disabled:opacity-50 flex items-center gap-1.5"
                    >
                      <HiOutlineXCircle className="w-4 h-4" />
                      Reject
                    </button>
                    <button
                      onClick={() => handleApprove(selectedStudent._id)}
                      disabled={actionLoading === selectedStudent._id}
                      className="px-4 py-2 rounded-xl text-sm font-semibold bg-teal-600 text-white hover:bg-teal-700 transition-all disabled:opacity-50 flex items-center gap-1.5 shadow-sm"
                    >
                      <HiOutlineCheckCircle className="w-4 h-4" />
                      Approve Student
                    </button>
                  </>
                )}
                {selectedStudent.status === 'rejected' && (
                  <button
                    onClick={() => handleApprove(selectedStudent._id)}
                    disabled={actionLoading === selectedStudent._id}
                    className="px-4 py-2 rounded-xl text-sm font-semibold bg-teal-600 text-white hover:bg-teal-700 transition-all disabled:opacity-50 flex items-center gap-1.5 shadow-sm"
                  >
                    <HiOutlineCheckCircle className="w-4 h-4" />
                    Approve Student
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminStudents;
