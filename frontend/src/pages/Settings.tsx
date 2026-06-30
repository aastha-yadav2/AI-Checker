import type React from 'react';
import { useState } from 'react';
import { Save, Key, Database, Globe, Bell, Shield, Palette } from 'lucide-react';
import { Card, PageHeader, Button, Toggle, TextField, SelectField } from '../components/ui';
import { useTheme } from '../context/ThemeContext';

interface SettingsSectionProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const SettingsSection: React.FC<SettingsSectionProps> = ({ title, description, icon, children }) => (
  <Card>
    <div className="mb-5 flex items-start gap-3">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400">
        {icon}
      </div>
      <div>
        <h3 className="th-heading text-base font-semibold">{title}</h3>
        <p className="th-muted mt-0.5 text-sm">{description}</p>
      </div>
    </div>
    {children}
  </Card>
);

const Settings: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();

  // Local UI state so toggles are interactive (persisted settings would be wired
  // to the backend later — these reflect immediate user intent for now).
  const [prefs, setPrefs] = useState({
    emailNotifications: true,
    rankingAlerts: true,
    weeklyReports: false,
    animations: true,
    compactMode: false,
    twoFactor: false,
    sessionTimeout: true,
    auditLogging: true,
  });

  const setPref = (key: keyof typeof prefs) => (value: boolean) =>
    setPrefs((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Configure your TalentSense AI platform preferences."
        actions={
          <Button>
            <Save size={16} />
            Save Changes
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* API Configuration */}
        <SettingsSection
          title="API Configuration"
          description="Configure API keys and external services."
          icon={<Key size={20} />}
        >
          <div className="space-y-4">
            <TextField
              label="Gemini API Key"
              type="password"
              placeholder="Enter your Gemini API key"
              defaultValue="••••••••••••••••"
            />
            <TextField label="API Rate Limit" placeholder="Requests per minute" defaultValue="60" />
          </div>
        </SettingsSection>

        {/* Database */}
        <SettingsSection
          title="Database"
          description="PostgreSQL connection settings."
          icon={<Database size={20} />}
        >
          <div className="space-y-4">
            <TextField
              label="Database URL"
              placeholder="postgresql://user:pass@host:5432/db"
              defaultValue="postgresql://localhost:5432/talentsense"
            />
            <TextField label="Connection Pool Size" placeholder="10" defaultValue="10" />
          </div>
        </SettingsSection>

        {/* Notifications */}
        <SettingsSection
          title="Notifications"
          description="Manage notification preferences."
          icon={<Bell size={20} />}
        >
          <div className="divide-y th-border">
            <Toggle
              label="Email Notifications"
              description="Get notified about new candidate applications"
              checked={prefs.emailNotifications}
              onChange={setPref('emailNotifications')}
            />
            <Toggle
              label="Ranking Alerts"
              description="Notify when AI rankings are ready"
              checked={prefs.rankingAlerts}
              onChange={setPref('rankingAlerts')}
            />
            <Toggle
              label="Weekly Reports"
              description="Receive weekly analytics summary"
              checked={prefs.weeklyReports}
              onChange={setPref('weeklyReports')}
            />
          </div>
        </SettingsSection>

        {/* General */}
        <SettingsSection
          title="General"
          description="Platform-wide preferences."
          icon={<Globe size={20} />}
        >
          <div className="space-y-4">
            <TextField label="Platform Name" placeholder="Your company name" defaultValue="TalentSense AI" />
            <SelectField label="Default Language" defaultValue="English">
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
            </SelectField>
          </div>
        </SettingsSection>

        {/* Appearance */}
        <SettingsSection
          title="Appearance"
          description="Customize the visual theme."
          icon={<Palette size={20} />}
        >
          <div className="divide-y th-border">
            <Toggle
              label="Dark Mode"
              description="Switch between dark and light themes"
              checked={isDark}
              onChange={toggleTheme}
            />
            <Toggle
              label="Animations"
              description="Enable transition animations"
              checked={prefs.animations}
              onChange={setPref('animations')}
            />
            <Toggle
              label="Compact Mode"
              description="Reduce spacing in data tables"
              checked={prefs.compactMode}
              onChange={setPref('compactMode')}
            />
          </div>
        </SettingsSection>

        {/* Security */}
        <SettingsSection
          title="Security"
          description="Security and access control settings."
          icon={<Shield size={20} />}
        >
          <div className="divide-y th-border">
            <Toggle
              label="Two-Factor Authentication"
              description="Require 2FA for all users"
              checked={prefs.twoFactor}
              onChange={setPref('twoFactor')}
            />
            <Toggle
              label="Session Timeout"
              description="Auto-logout after 30 minutes of inactivity"
              checked={prefs.sessionTimeout}
              onChange={setPref('sessionTimeout')}
            />
            <Toggle
              label="Audit Logging"
              description="Log all user actions for compliance"
              checked={prefs.auditLogging}
              onChange={setPref('auditLogging')}
            />
          </div>
        </SettingsSection>
      </div>
    </div>
  );
};

export default Settings;
