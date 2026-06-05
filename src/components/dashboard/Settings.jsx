import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Settings = () => {
    const [settings, setSettings] = useState({
        emailNotifications: true,
        inAppNotifications: true,
        smsNotifications: false,
        darkMode: false,
    });
    const [loadingSettings, setLoadingSettings] = useState(true);
    const [savingField, setSavingField] = useState(null);
    const [toast, setToast] = useState(null);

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
                        smsNotifications: response.data.settings.smsNotifications,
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

    const settingsList = [
        { key: 'emailNotifications', title: 'Email Notifications', desc: 'Receive email alerts for complaint updates' },
        { key: 'inAppNotifications', title: 'In-App Notifications', desc: 'Show notifications in the dashboard' },
        { key: 'smsNotifications', title: 'SMS Notifications', desc: 'Get text alerts for urgent updates' },
        { key: 'darkMode', title: 'Dark Mode', desc: 'Switch to dark theme' },
    ];

    if (loadingSettings) {
        return (
            <div className="space-y-6 animate-fade-in">
                <h2 className="text-xl font-bold text-gray-800">Settings</h2>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <div className="flex items-center justify-center gap-3">
                        <div className="w-5 h-5 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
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
                            : 'bg-green-600'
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
                                <div className="w-4 h-4 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
                            )}
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={settings[setting.key]}
                                    onChange={() => handleToggle(setting.key)}
                                    className="sr-only peer"
                                    disabled={savingField === setting.key}
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600" />
                            </label>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Settings;
