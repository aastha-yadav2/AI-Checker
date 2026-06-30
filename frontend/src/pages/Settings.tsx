import type React from 'react';
import { Save, Key, Database, Globe, Bell, Shield, Palette } from 'lucide-react';

interface SettingsSectionProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const SettingsSection: React.FC<SettingsSectionProps> = ({ title, description, icon, children }) => (
  <div className="glass-card p-5">
    <div className="flex items-start gap-3 mb-5">
      <div className="w-10 h-10 rounded-xl bg-primary-600/15 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="text-base font-semibold text-white">{title}</h3>
        <p className="text-sm text-surface-200 mt-0.5">{description}</p>
      </div>
    </div>
    {children}
  </div>
);

const InputField: React.FC<{
  label: string;
  type?: string;
  placeholder: string;
  defaultValue?: string;
}> = ({ label, type = 'text', placeholder, defaultValue }) => (
  <div>
    <label className="block text-sm font-medium text-surface-200 mb-1.5">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      defaultValue={defaultValue}
      className="w-full px-4 py-2.5 bg-surface-900/60 border border-white/5 rounded-xl text-sm text-surface-100 placeholder:text-surface-700 focus:outline-none focus:border-primary-500/40 focus:ring-1 focus:ring-primary-500/20 transition-all"
    />
  </div>
);

const ToggleSwitch: React.FC<{ label: string; description: string; defaultChecked?: boolean }> = ({
  label,
  description,
  defaultChecked = false,
}) => (
  <div className="flex items-center justify-between py-3">
    <div>
      <p className="text-sm font-medium text-surface-100">{label}</p>
      <p className="text-xs text-surface-700 mt-0.5">{description}</p>
    </div>
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" className="sr-only peer" defaultChecked={defaultChecked} />
      <div className="w-10 h-5.5 bg-surface-800 rounded-full peer peer-checked:bg-primary-600 transition-colors duration-200 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4.5 after:w-4.5 after:transition-transform after:duration-200 peer-checked:after:translate-x-[18px]" />
    </label>
  </div>
);

const Settings: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Settings</h1>
          <p className="text-surface-200 mt-1 text-sm">
            Configure your TalentSense AI platform preferences.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-primary text-white text-sm font-semibold shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40 hover:scale-[1.02] transition-all duration-200">
          <Save size={16} />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* API Configuration */}
        <SettingsSection
          title="API Configuration"
          description="Configure API keys and external services."
          icon={<Key size={20} className="text-primary-400" />}
        >
          <div className="space-y-4">
            <InputField
              label="Gemini API Key"
              type="password"
              placeholder="Enter your Gemini API key"
              defaultValue="••••••••••••••••"
            />
            <InputField
              label="API Rate Limit"
              placeholder="Requests per minute"
              defaultValue="60"
            />
          </div>
        </SettingsSection>

        {/* Database */}
        <SettingsSection
          title="Database"
          description="PostgreSQL connection settings."
          icon={<Database size={20} className="text-primary-400" />}
        >
          <div className="space-y-4">
            <InputField
              label="Database URL"
              placeholder="postgresql://user:pass@host:5432/db"
              defaultValue="postgresql://localhost:5432/talentsense"
            />
            <InputField label="Connection Pool Size" placeholder="10" defaultValue="10" />
          </div>
        </SettingsSection>

        {/* Notifications */}
        <SettingsSection
          title="Notifications"
          description="Manage notification preferences."
          icon={<Bell size={20} className="text-primary-400" />}
        >
          <div className="divide-y divide-white/5">
            <ToggleSwitch
              label="Email Notifications"
              description="Get notified about new candidate applications"
              defaultChecked
            />
            <ToggleSwitch
              label="Ranking Alerts"
              description="Notify when AI rankings are ready"
              defaultChecked
            />
            <ToggleSwitch
              label="Weekly Reports"
              description="Receive weekly analytics summary"
            />
          </div>
        </SettingsSection>

        {/* General */}
        <SettingsSection
          title="General"
          description="Platform-wide preferences."
          icon={<Globe size={20} className="text-primary-400" />}
        >
          <div className="space-y-4">
            <InputField
              label="Platform Name"
              placeholder="Your company name"
              defaultValue="TalentSense AI"
            />
            <div>
              <label className="block text-sm font-medium text-surface-200 mb-1.5">
                Default Language
              </label>
              <select className="w-full px-4 py-2.5 bg-surface-900/60 border border-white/5 rounded-xl text-sm text-surface-100 focus:outline-none focus:border-primary-500/40 focus:ring-1 focus:ring-primary-500/20 transition-all">
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
              </select>
            </div>
          </div>
        </SettingsSection>

        {/* Appearance */}
        <SettingsSection
          title="Appearance"
          description="Customize the visual theme."
          icon={<Palette size={20} className="text-primary-400" />}
        >
          <div className="divide-y divide-white/5">
            <ToggleSwitch
              label="Dark Mode"
              description="Use dark theme (currently active)"
              defaultChecked
            />
            <ToggleSwitch
              label="Animations"
              description="Enable transition animations"
              defaultChecked
            />
            <ToggleSwitch
              label="Compact Mode"
              description="Reduce spacing in data tables"
            />
          </div>
        </SettingsSection>

        {/* Security */}
        <SettingsSection
          title="Security"
          description="Security and access control settings."
          icon={<Shield size={20} className="text-primary-400" />}
        >
          <div className="divide-y divide-white/5">
            <ToggleSwitch
              label="Two-Factor Authentication"
              description="Require 2FA for all users"
            />
            <ToggleSwitch
              label="Session Timeout"
              description="Auto-logout after 30 minutes of inactivity"
              defaultChecked
            />
            <ToggleSwitch
              label="Audit Logging"
              description="Log all user actions for compliance"
              defaultChecked
            />
          </div>
        </SettingsSection>
      </div>
    </div>
  );
};

export default Settings;
