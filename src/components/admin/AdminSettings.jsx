import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/authContext';

const AdminSettings = () => {
    const { user } = useAuth();
    const [settings, setSettings] = useState({
        emailNotifications: true,
        inAppNotifications: true,
        autoAssignComplaints: false,
        escalationAlerts: true,
        weeklyReport: true,
        darkMode: false,
    });
    const [loadingSettings, setLoadingSettings] = useState(true);
    const [savingField, setSavingField] = useState(null);
    const [toast, setToast] = useState(null);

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

    // Fetch settings on mount
    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await axios.get('http://localhost:3000/api/settings', {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (response.data.success) {
                    setSettings({
                        emailNotifications: response.data.settings.emailNotifications,
                        inAppNotifications: response.data.settings.inAppNotifications,
                        autoAssignComplaints: response.data.settings.autoAssignComplaints,
                        escalationAlerts: response.data.settings.escalationAlerts,
                        weeklyReport: response.data.settings.weeklyReport,
                        darkMode: response.data.settings.darkMode,
                    });
                }
            } catch (error) {
                showToast('Failed to load settings', 'error');
            } finally {
                setLoadingSettings(false);
            }
        };
        fetchSettings();
    }, []);

    // Show toast notification
    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    // Handle toggle change
    const handleToggle = async (field) => {
        const newValue = !settings[field];
        const prevSettings = { ...settings };

        // Optimistic update
        setSettings((prev) => ({ ...prev, [field]: newValue }));
        setSavingField(field);

        try {
            const response = await axios.put(
                'http://localhost:3000/api/settings',
                { [field]: newValue },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (response.data.success) {
                showToast('Setting updated successfully');
            }
        } catch (error) {
            // Revert on failure
            setSettings(prevSettings);
            showToast('Failed to update setting', 'error');
        } finally {
            setSavingField(null);
        }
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

    const settingsList = [
        { key: 'emailNotifications', title: 'Email Notifications', desc: 'Receive email alerts for new complaints' },
        { key: 'inAppNotifications', title: 'In-App Notifications', desc: 'Show notifications in the dashboard' },
        { key: 'autoAssignComplaints', title: 'Auto-assign Complaints', desc: 'Automatically assign complaints based on category' },
        { key: 'escalationAlerts', title: 'Escalation Alerts', desc: 'Get notified when complaints exceed resolution time' },
        { key: 'weeklyReport', title: 'Weekly Report', desc: 'Receive weekly summary reports via email' },
        { key: 'darkMode', title: 'Dark Mode', desc: 'Switch to dark theme' },
    ];

    if (loadingSettings) {
        return (
            <div className="space-y-6 animate-fade-in">
                <h2 className="text-xl font-bold text-gray-800">Settings</h2>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <div className="flex items-center justify-center gap-3">
                        <div className="w-5 h-5 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
                        <p className="text-sm text-gray-400">Loading settings...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in">
            <h2 className="text-xl font-bold text-gray-800">Settings</h2>

            {/* Toast Notification */}
            {toast && (
                <div
                    className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg text-sm font-medium text-white transition-all duration-300 animate-slide-up ${
                        toast.type === 'error'
                            ? 'bg-red-500'
                            : 'bg-teal-600'
                    }`}
                >
                    <div className="flex items-center gap-2">
                        <span>{toast.type === 'error' ? '✕' : '✓'}</span>
                        <span>{toast.message}</span>
                    </div>
                </div>
            )}

            {/* Settings Toggles */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100">
                {settingsList.map((setting) => (
                    <div key={setting.key} className="flex items-center justify-between px-6 py-4">
                        <div>
                            <p className="text-sm font-semibold text-gray-700">{setting.title}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{setting.desc}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            {savingField === setting.key && (
                                <div className="w-4 h-4 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
                            )}
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={settings[setting.key]}
                                    onChange={() => handleToggle(setting.key)}
                                    className="sr-only peer"
                                    disabled={savingField === setting.key}
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-teal-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-600" />
                            </label>
                        </div>
                    </div>
                ))}
            </div>

            {/* Admin Account Info */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h3 className="text-base font-bold text-gray-800">Account Information</h3>
                </div>
                <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between bg-gray-50 rounded-xl p-4">
                        <div>
                            <p className="text-sm font-semibold text-gray-700">Admin Account</p>
                            <p className="text-xs text-gray-400 mt-0.5">{user?.email || 'admin@university.edu'}</p>
                        </div>
                        <span className="text-[11px] font-semibold bg-amber-100 text-amber-700 px-2.5 py-1 rounded-lg border border-amber-200">
                            Administrator
                        </span>
                    </div>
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
                            <p className="text-xs text-gray-400 mt-0.5">Add extra security to your admin account</p>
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
                                    onChange={(e) =>
                                        setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value }))
                                    }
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
                                    onChange={(e) =>
                                        setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))
                                    }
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
                                    onChange={(e) =>
                                        setPasswordForm((prev) => ({ ...prev, confirmPassword: e.target.value }))
                                    }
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

export default AdminSettings;
