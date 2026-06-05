import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  HiOutlineBell,
  HiOutlineClipboardList,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
  HiOutlineXCircle,
  HiOutlineRefresh,
  HiOutlineUserGroup,
} from 'react-icons/hi';

const AdminNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem('token');

        // Fetch recent complaints and pending students to generate notifications
        const [complaintsRes, studentsRes] = await Promise.all([
          axios.get('http://localhost:3000/api/complaints/all', { headers: { Authorization: `Bearer ${token}` } }),
          axios.get('http://localhost:3000/api/auth/students', { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        const notifs = [];

        if (complaintsRes.data.success) {
          const complaints = complaintsRes.data.complaints;

          // New complaints (last 24 hours)
          const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
          const newComplaints = complaints.filter(c => new Date(c.createdAt) > oneDayAgo);
          newComplaints.forEach(c => {
            notifs.push({
              title: `New complaint ${c.complaintId} submitted`,
              desc: `${c.userId?.name || 'A student'} submitted: "${c.title}"`,
              time: timeSince(new Date(c.createdAt)),
              type: 'new',
              date: new Date(c.createdAt),
            });
          });

          // Pending complaints older than 2 days
          const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);
          const oldPending = complaints.filter(c => c.status === 'Pending' && new Date(c.createdAt) < twoDaysAgo);
          if (oldPending.length > 0) {
            notifs.push({
              title: `${oldPending.length} complaint(s) pending > 48 hours`,
              desc: `Complaints ${oldPending.map(c => c.complaintId).join(', ')} need urgent attention.`,
              time: 'Ongoing',
              type: 'warning',
              date: new Date(),
            });
          }

          // Recently resolved
          const recentResolved = complaints.filter(c => c.status === 'Resolved' && new Date(c.updatedAt) > oneDayAgo);
          recentResolved.forEach(c => {
            notifs.push({
              title: `Complaint ${c.complaintId} resolved`,
              desc: `"${c.title}" has been marked as resolved.`,
              time: timeSince(new Date(c.updatedAt)),
              type: 'resolved',
              date: new Date(c.updatedAt),
            });
          });

          // High priority pending
          const highPriority = complaints.filter(c => c.priority === 'High' && c.status === 'Pending');
          if (highPriority.length > 0) {
            notifs.push({
              title: `${highPriority.length} high-priority complaint(s) pending`,
              desc: `These need immediate attention: ${highPriority.map(c => c.complaintId).join(', ')}`,
              time: 'Action required',
              type: 'urgent',
              date: new Date(),
            });
          }
        }

        if (studentsRes.data.success) {
          const pendingStudents = studentsRes.data.students.filter(s => s.status === 'pending');
          if (pendingStudents.length > 0) {
            notifs.push({
              title: `${pendingStudents.length} student registration(s) pending`,
              desc: `${pendingStudents.map(s => s.name).slice(0, 3).join(', ')}${pendingStudents.length > 3 ? '...' : ''} are waiting for approval.`,
              time: 'Action required',
              type: 'info',
              date: new Date(),
            });
          }
        }

        // Sort by date descending
        notifs.sort((a, b) => b.date - a.date);
        setNotifications(notifs);
      } catch (error) {
        console.error('Failed to fetch notifications:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, []);

  const timeSince = (date) => {
    const seconds = Math.floor((new Date() - date) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const getNotifIcon = (type) => {
    switch (type) {
      case 'new': return <HiOutlineClipboardList className="w-5 h-5" />;
      case 'urgent': return <HiOutlineExclamationCircle className="w-5 h-5" />;
      case 'resolved': return <HiOutlineCheckCircle className="w-5 h-5" />;
      case 'warning': return <HiOutlineClock className="w-5 h-5" />;
      case 'info': return <HiOutlineUserGroup className="w-5 h-5" />;
      default: return <HiOutlineBell className="w-5 h-5" />;
    }
  };

  const getNotifStyle = (type) => {
    switch (type) {
      case 'new': return 'bg-blue-100 text-blue-600';
      case 'urgent': return 'bg-red-100 text-red-600';
      case 'resolved': return 'bg-green-100 text-green-600';
      case 'warning': return 'bg-amber-100 text-amber-600';
      case 'info': return 'bg-purple-100 text-purple-600';
      default: return 'bg-gray-100 text-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center animate-pulse">
            <HiOutlineBell className="w-5 h-5 text-white" />
          </div>
          <p className="text-sm text-gray-400 font-medium">Loading notifications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Notifications</h2>
          <p className="text-sm text-gray-400 mt-0.5">System alerts and activity updates</p>
        </div>
        <button
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-all"
        >
          <HiOutlineRefresh className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {notifications.length > 0 ? (
        <div className="space-y-3">
          {notifications.map((notif, i) => (
            <div key={i} className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-all duration-300 animate-slide-up opacity-0 stagger-${Math.min(i + 1, 6)}`}>
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${getNotifStyle(notif.type)}`}>
                  {getNotifIcon(notif.type)}
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-gray-800">{notif.title}</h4>
                  <p className="text-xs text-gray-400 mt-1">{notif.desc}</p>
                  <p className="text-[11px] text-gray-300 mt-2">{notif.time}</p>
                </div>
                {(notif.type === 'new' || notif.type === 'urgent') && (
                  <div className="w-2.5 h-2.5 rounded-full bg-teal-500 mt-1 flex-shrink-0" />
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
          <HiOutlineBell className="w-12 h-12 text-gray-300 mx-auto" />
          <p className="text-sm font-semibold text-gray-500 mt-3">No notifications</p>
          <p className="text-xs text-gray-400 mt-1">Everything is up to date!</p>
        </div>
      )}
    </div>
  );
};

export default AdminNotifications;
