// Settings.jsx
import { useState, useEffect } from 'react';

export default function Settings() {
  const [settings, setSettings] = useState(() => {
    // Load from localStorage on initial render
    const saved = localStorage.getItem('userSettings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (error) {
        console.error('Error parsing settings:', error);
      }
    }
    // Default settings
    return {
      // Account Settings
      emailNotifications: false,
      smsNotifications: false,
      
      // Payment Settings
      paymentReminders: true,
      
      // Notification Settings
      billAlerts: true,
      communityAnnouncements: false,
      
      // Privacy Settings
      showPaymentHistory: true,
      hidePaymentAmounts: false,
      anonymizeData: true,
      
      // Language Settings
      language: 'en', // 'en' or 'tn'
    };
  });

  // Auto-save to localStorage whenever settings change
  useEffect(() => {
    localStorage.setItem('userSettings', JSON.stringify(settings));
  }, [settings]);

  const handleToggle = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const ToggleSwitch = ({ isOn, onChange }) => (
    <button
      onClick={onChange}
      className={`
        relative inline-flex h-6 w-11 items-center rounded-full transition-all duration-300 ease-in-out
        ${isOn ? 'bg-primary' : 'bg-gray-700'}
        focus:outline-none focus:ring-2 focus:ring-primary/30
      `}
    >
      <span
        className={`
          inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-all duration-300 ease-in-out
          ${isOn ? 'translate-x-6' : 'translate-x-1'}
        `}
      />
    </button>
  );

  const Section = ({ title, children }) => (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-white mb-4">
        {title}
      </h2>
      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        {children}
      </div>
    </div>
  );

  const SettingItem = ({ label, description, action, isLast = false }) => (
    <div className={`flex items-center justify-between p-6 ${!isLast ? 'border-b border-border' : ''}`}>
      <div className="flex-1 pr-6">
        <h3 className="font-medium text-white mb-1">{label}</h3>
        {description && <p className="text-gray-400 text-sm mt-1">{description}</p>}
      </div>
      <div className="shrink-0">
        {action}
      </div>
    </div>
  );

  const SelectButton = ({ value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    const options = [
      { value: 'en', label: 'English' },
      { value: 'tn', label: 'Setswana' }
    ];

    const currentOption = options.find(opt => opt.value === value) || options[0];

    return (
      <div className="relative w-full">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full px-4 py-3 bg-surface border border-border rounded-lg hover:border-gray-500 transition-colors text-left"
        >
          <span className="text-white">{currentOption.label}</span>
          <svg 
            className={`w-5 h-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {isOpen && (
          <div className="absolute left-0 right-0 top-full mt-1 bg-surface border border-border rounded-lg shadow-lg z-10">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`flex items-center justify-between w-full px-4 py-3 text-left hover:bg-white/5 transition-colors ${
                  option.value === value ? 'text-primary bg-primary/5' : 'text-white'
                }`}
              >
                <span>{option.label}</span>
                {option.value === value && (
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="px-4 md:px-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-white">Settings</h1>
        <p className="text-gray-400 mt-1">Manage your account preferences</p>
      </div>

      {/* Account Settings */}
      <Section title="Account">
        <SettingItem
          label="Email Notifications"
          description="Receive updates and alerts via email"
          action={<ToggleSwitch isOn={settings.emailNotifications} onChange={() => handleToggle('emailNotifications')} />}
        />
        <SettingItem
          label="SMS Notifications"
          description="Get text message alerts for important updates"
          action={<ToggleSwitch isOn={settings.smsNotifications} onChange={() => handleToggle('smsNotifications')} />}
          isLast
        />
      </Section>

      {/* Payment Settings */}
      <Section title="Payment">
        <SettingItem
          label="Payment Reminders"
          description="Send reminders 3 days before payment due dates"
          action={<ToggleSwitch isOn={settings.paymentReminders} onChange={() => handleToggle('paymentReminders')} />}
          isLast
        />
      </Section>

      {/* Notification Settings */}
      <Section title="Notifications">
        <SettingItem
          label="Bill Alerts"
          description="Notify when new bills are issued"
          action={<ToggleSwitch isOn={settings.billAlerts} onChange={() => handleToggle('billAlerts')} />}
        />
        <SettingItem
          label="Community Announcements"
          description="Receive updates from your community"
          action={<ToggleSwitch isOn={settings.communityAnnouncements} onChange={() => handleToggle('communityAnnouncements')} />}
          isLast
        />
      </Section>

      {/* Privacy Settings */}
      <Section title="Privacy">
        <SettingItem
          label="Show Payment History"
          description="Display past payments in dashboard"
          action={<ToggleSwitch isOn={settings.showPaymentHistory} onChange={() => handleToggle('showPaymentHistory')} />}
        />
        <SettingItem
          label="Hide Payment Amounts"
          description="Hide payment amounts from dashboard view"
          action={<ToggleSwitch isOn={settings.hidePaymentAmounts} onChange={() => handleToggle('hidePaymentAmounts')} />}
        />
        <SettingItem
          label="Anonymize Usage Data"
          description="Share anonymized data to improve service"
          action={<ToggleSwitch isOn={settings.anonymizeData} onChange={() => handleToggle('anonymizeData')} />}
          isLast
        />
      </Section>

      {/* Language Settings */}
      <Section title="Language">
        <div className="p-6 h-70">
          <div className="mb-4">
            <h3 className="font-medium text-white mb-1">App Language</h3>
            <p className="text-gray-400 text-sm">Choose your preferred language</p>
          </div>
          <div className="w-full max-w-md">
            <SelectButton 
              value={settings.language} 
              onChange={(value) => setSettings(prev => ({ ...prev, language: value }))} 
            />
          </div>
        </div>
      </Section>
    </div>
  );
}