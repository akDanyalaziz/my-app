import React, { useState, useEffect } from 'react';
import {
  HiOutlineUser,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineAcademicCap,
  HiOutlineIdentification,
  HiOutlineLocationMarker,
  HiOutlinePencil,
  HiOutlineCamera,
  HiOutlineShieldCheck,
  HiOutlineCalendar,
  HiOutlineCheck,
  HiOutlineX,
} from 'react-icons/hi';
import axios from 'axios';
import { useAuth } from '../../context/authContext';

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  // Profile data from the API
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    registrationNo: '',
    department: '',
    semester: '',
    batch: '',
    address: '',
    dob: '',
    status: '',
  });

  // Editable form data (copy of profileData when entering edit mode)
  const [formData, setFormData] = useState({});

  // Password change modal state
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const token = localStorage.getItem('token');

  // Show toast
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Fetch profile on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/auth/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.data.success) {
          const u = response.data.user;
          setProfileData({
            name: u.name || '',
            email: u.email || '',
            phone: u.phone || '',
            registrationNo: u.registrationNo || '',
            department: u.department || '',
            semester: u.semester || '',
            batch: u.batch || '',
            address: u.address || '',
            dob: u.dob || '',
            status: u.status || 'active',
          });
        }
      } catch (error) {
        showToast('Failed to load profile', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  // Enter edit mode
  const handleEditClick = () => {
    setFormData({ ...profileData });
    setIsEditing(true);
  };

  // Cancel edit
  const handleCancel = () => {
    setIsEditing(false);
    setFormData({});
  };

  // Save changes
  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await axios.put(
        'http://localhost:3000/api/auth/profile',
        {
          name: formData.name,
          phone: formData.phone,
          department: formData.department,
          semester: formData.semester,
          batch: formData.batch,
          address: formData.address,
          dob: formData.dob,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        setProfileData({ ...formData });
        setIsEditing(false);
        showToast('Profile updated successfully');
      }
    } catch (error) {
      showToast(error.response?.data?.error || 'Failed to update profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  // Handle form input change
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Handle password change
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPasswordError('');

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters');
      return;
    }

    setPasswordLoading(true);

    try {
      const response = await axios.put(
        'http://localhost:3000/api/auth/change-password',
        {
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        showToast('Password changed successfully');
        setShowPasswordModal(false);
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      }
    } catch (error) {
      setPasswordError(error.response?.data?.error || 'Failed to change password');
    } finally {
      setPasswordLoading(false);
    }
  };

  const personalFields = [
    { key: 'name', label: 'Full Name', icon: HiOutlineUser, editable: true },
    { key: 'email', label: 'Email Address', icon: HiOutlineMail, editable: false },
    { key: 'phone', label: 'Phone Number', icon: HiOutlinePhone, editable: true },
    { key: 'dob', label: 'Date of Birth', icon: HiOutlineCalendar, editable: true },
    { key: 'address', label: 'Address', icon: HiOutlineLocationMarker, editable: true },
  ];

  const academicFields = [
    { key: 'registrationNo', label: 'Student ID', icon: HiOutlineIdentification, editable: false },
    { key: 'department', label: 'Department', icon: HiOutlineAcademicCap, editable: true },
    { key: 'semester', label: 'Semester', icon: HiOutlineAcademicCap, editable: true },
    { key: 'batch', label: 'Batch', icon: HiOutlineAcademicCap, editable: true },
  ];

  const infoSections = [
    { title: 'Personal Information', icon: HiOutlineUser, fields: personalFields },
    { title: 'Academic Information', icon: HiOutlineAcademicCap, fields: academicFields },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="flex items-center justify-center gap-3">
            <div className="w-5 h-5 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-gray-400">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg text-sm font-medium text-white transition-all duration-300 animate-slide-up ${
            toast.type === 'error' ? 'bg-red-500' : 'bg-teal-600'
          }`}
        >
          <div className="flex items-center gap-2">
            <span>{toast.type === 'error' ? '✕' : '✓'}</span>
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Profile Header Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in">
        {/* Cover */}
        <div className="h-36 bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-500 relative">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDYwIEwgNjAgMCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
        </div>

        {/* Profile Info */}
        <div className="px-6 pb-6 -mt-14 relative">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
            {/* Avatar */}
            <div className="relative group">
              <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-teal-300 to-cyan-600 flex items-center justify-center text-white text-4xl font-bold shadow-xl border-4 border-white">
                {profileData.name.charAt(0) || 'U'}
              </div>
              <button className="absolute bottom-1 right-1 w-8 h-8 rounded-lg bg-white shadow-md flex items-center justify-center text-gray-500 hover:text-teal-600 opacity-0 group-hover:opacity-100 transition-all duration-200">
                <HiOutlineCamera className="w-4 h-4" />
              </button>
            </div>

            {/* Name & Meta */}
            <div className="flex-1 pb-1">
              <h2 className="text-2xl font-bold text-gray-800">{profileData.name || 'Student'}</h2>
              <p className="text-sm text-gray-500 mt-0.5">
                {profileData.department || 'No department'} • {profileData.semester || 'No semester'}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg border ${
                  profileData.status === 'active'
                    ? 'bg-teal-100 text-teal-700 border-teal-200'
                    : profileData.status === 'pending'
                    ? 'bg-amber-100 text-amber-700 border-amber-200'
                    : 'bg-red-100 text-red-700 border-red-200'
                }`}>
                  <HiOutlineShieldCheck className="w-3 h-3" />
                  {profileData.status === 'active' ? 'Active Student' : profileData.status === 'pending' ? 'Pending Approval' : 'Rejected'}
                </span>
                {profileData.registrationNo && (
                  <span className="text-[11px] font-medium bg-gray-100 text-gray-500 px-2.5 py-1 rounded-lg">
                    {profileData.registrationNo}
                  </span>
                )}
              </div>
            </div>

            {/* Edit / Save / Cancel Buttons */}
            {isEditing ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCancel}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-all duration-200"
                  disabled={saving}
                >
                  <HiOutlineX className="w-4 h-4" />
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-xl text-sm font-semibold hover:bg-teal-700 transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50"
                  id="profile-save-btn"
                >
                  {saving ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <HiOutlineCheck className="w-4 h-4" />
                  )}
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            ) : (
              <button
                onClick={handleEditClick}
                className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-xl text-sm font-semibold hover:bg-teal-700 transition-all duration-200 shadow-sm hover:shadow-md"
                id="profile-edit-btn"
              >
                <HiOutlinePencil className="w-4 h-4" />
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Info Sections */}
      {infoSections.map((section, sIdx) => {
        const SectionIcon = section.icon;
        return (
          <div
            key={section.title}
            className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-slide-up opacity-0 stagger-${sIdx + 2}`}
          >
            <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-100 flex items-center justify-center">
                <SectionIcon className="w-5 h-5 text-teal-600" />
              </div>
              <h3 className="text-base font-bold text-gray-800">{section.title}</h3>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
              {section.fields.map((field) => {
                const FieldIcon = field.icon;
                const displayValue = profileData[field.key] || '—';
                const editValue = formData[field.key] || '';
                return (
                  <div key={field.key} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <FieldIcon className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">{field.label}</p>
                      {isEditing && field.editable ? (
                        <input
                          type="text"
                          value={editValue}
                          onChange={(e) => handleInputChange(field.key, e.target.value)}
                          className="mt-1 w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                          placeholder={`Enter ${field.label.toLowerCase()}`}
                        />
                      ) : (
                        <p className="text-sm font-medium text-gray-700 mt-0.5">{displayValue}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Account Security */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-slide-up opacity-0 stagger-5">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center">
            <HiOutlineShieldCheck className="w-5 h-5 text-amber-600" />
          </div>
          <h3 className="text-base font-bold text-gray-800">Account Security</h3>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between bg-gray-50 rounded-xl p-4">
            <div>
              <p className="text-sm font-semibold text-gray-700">Password</p>
              <p className="text-xs text-gray-400 mt-0.5">Keep your account secure</p>
            </div>
            <button
              onClick={() => setShowPasswordModal(true)}
              className="text-sm font-semibold text-teal-600 hover:text-teal-700 px-4 py-2 rounded-lg hover:bg-teal-50 transition-all"
            >
              Change Password
            </button>
          </div>
          <div className="flex items-center justify-between bg-gray-50 rounded-xl p-4">
            <div>
              <p className="text-sm font-semibold text-gray-700">Two-Factor Authentication</p>
              <p className="text-xs text-gray-400 mt-0.5">Add extra security to your account</p>
            </div>
            <button className="text-sm font-semibold text-gray-400 px-4 py-2 rounded-lg border border-gray-200 cursor-not-allowed">
              Coming Soon
            </button>
          </div>
        </div>
      </div>

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowPasswordModal(false)}>
          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 overflow-hidden animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-teal-600 to-cyan-600">
              <h3 className="text-base font-bold text-white">Change Password</h3>
              <p className="text-xs text-teal-100 mt-0.5">Enter your current password and choose a new one</p>
            </div>
            <form onSubmit={handlePasswordChange} className="p-6 space-y-4">
              {passwordError && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
                  {passwordError}
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Current Password</label>
                <input
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                  placeholder="Enter current password"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">New Password</label>
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                  placeholder="Enter new password (min 6 chars)"
                  required
                  minLength={6}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm New Password</label>
                <input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                  placeholder="Re-enter new password"
                  required
                  minLength={6}
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowPasswordModal(false);
                    setPasswordError('');
                    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
                  }}
                  className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-medium rounded-xl hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="flex-1 px-4 py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-sm font-medium rounded-xl hover:from-teal-700 hover:to-cyan-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {passwordLoading && (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  )}
                  {passwordLoading ? 'Changing...' : 'Change Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
