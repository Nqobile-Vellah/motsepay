import { useState, useEffect, useRef } from 'react';
import { FiMenu, FiMapPin, FiX, FiHome, FiLayers, FiBell, FiCreditCard, FiUser, FiSettings, FiHelpCircle, FiLogOut, FiPaperclip, FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import Footer from './Footer';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showReportModal, setShowReportModal] = useState(false);
  const [issue, setIssue] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null, 'success', 'error'
  const location = useLocation();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // Fetch unread notifications count from localStorage
  useEffect(() => {
    const updateUnreadCount = () => {
      try {
        const saved = localStorage.getItem('notifications');
        if (saved) {
          const notifications = JSON.parse(saved);
          const unread = notifications.filter(n => !n.read).length;
          setUnreadCount(unread);
        }
      } catch (error) {
        console.error('Error reading notifications:', error);
      }
    };

    updateUnreadCount();
    const interval = setInterval(updateUnreadCount, 5000);

    return () => clearInterval(interval);
  }, []);

  const menuItems = [
    { icon: <FiHome />, path: '/dashboard/home', label: 'Home' },
    { icon: <FiMapPin />, path: '/dashboard/properties', label: 'Properties' },
    { icon: <FiLayers />, path: '/dashboard/analytics', label: 'Analytics' },
    { icon: <FiCreditCard />, path: '/dashboard/payments', label: 'Payments' },
    { 
      icon: <FiBell />, 
      path: '/dashboard/notifications', 
      label: 'Notifications', 
      badge: unreadCount > 0,
      badgeCount: unreadCount
    },
  ];

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      navigate('/');
    }, 500);
  };

  const handleReportIssue = () => {
    setShowReportModal(true);
    setShowUserMenu(false);
    // Reset form state when opening modal
    setIssue('');
    setSelectedFile(null);
    setSubmitStatus(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.size <= 5 * 1024 * 1024) { // 5MB limit
      setSelectedFile(file);
    } else {
      // Show error in modal
      setSubmitStatus('error');
      setTimeout(() => {
        setSubmitStatus(null);
      }, 3000);
    }
  };

  const sendIssueToEmail = async (issueData) => {
    // This is a mock function. In a real app, you would:
    // 1. Send to your backend API
    // 2. Backend sends email via SendGrid, AWS SES, etc.
    // 3. Or use a service like Formspree, EmailJS
    
    // For demo, simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Email would be sent to: support@motsepay.co.bw');
        console.log('Issue data:', issueData);
        resolve(true);
      }, 1000);
    });
  };

  const handleSubmit = async () => {
    if (!issue.trim()) {
      setSubmitStatus('error');
      setTimeout(() => {
        setSubmitStatus(null);
      }, 3000);
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Prepare issue data
      const issueData = {
        issue: issue.trim(),
        file: selectedFile ? {
          name: selectedFile.name,
          size: selectedFile.size,
          type: selectedFile.type
        } : null,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
      };

      // Send to email (mock function)
      await sendIssueToEmail(issueData);
      
      // Show success
      setSubmitStatus('success');
      
      // Auto-reset after 3 seconds
      setTimeout(() => {
        setShowReportModal(false);
        setIssue('');
        setSelectedFile(null);
        setSubmitStatus(null);
        setIsSubmitting(false);
      }, 3000);
      
    } catch (error) {
      console.error('Error submitting issue:', error);
      setSubmitStatus('error');
      setIsSubmitting(false);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const closeModal = () => {
    setShowReportModal(false);
    setSubmitStatus(null);
  };

  return (
    <div className="flex h-screen bg-bg">
      {/* Report Issue Modal */}
      {showReportModal && (
        <div 
          className="fixed inset-0 bg-black/70 z-60 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div 
            className="bg-surface border border-border rounded-xl w-full max-w-md shadow-2xl animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-6 pb-4 border-b border-primary/30">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Report an Issue</h2>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10"
                  disabled={isSubmitting}
                >
                  <FiX size={24} />
                </button>
              </div>
              <p className="text-gray-400 text-sm mt-1">Describe the problem you're experiencing</p>
            </div>

            {/* Success/Error Messages */}
            {submitStatus === 'success' && (
              <div className="m-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <FiCheck className="text-green-500" size={20} />
                  </div>
                  <div>
                    <h3 className="text-white font-medium">Report Sent Successfully!</h3>
                    <p className="text-gray-300 text-sm mt-1">
                      We've received your issue and will get back to you soon.
                    </p>
                    <p className="text-gray-400 text-xs mt-2">
                      A confirmation has been sent to our support team.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="m-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                    <FiAlertCircle className="text-red-500" size={20} />
                  </div>
                  <div>
                    <h3 className="text-white font-medium">Please describe your issue</h3>
                    <p className="text-gray-300 text-sm mt-1">
                      We need a description to help you better.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Body (only show when not in success state) */}
            {!submitStatus && (
              <div className="p-6">
                <div className="space-y-6">
                  {/* Issue Description */}
                  <div>
                    <label className="block text-white font-medium mb-2">
                      What is your issue? <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      value={issue}
                      onChange={(e) => setIssue(e.target.value)}
                      placeholder="Describe the issue in detail..."
                      className="w-full h-32 px-4 py-3 bg-surface border border-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none"
                      rows={4}
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="block text-white font-medium mb-2">
                      Attach a screenshot (optional)
                    </label>
                    <div className="space-y-3">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                        disabled={isSubmitting}
                      />
                      
                      {selectedFile ? (
                        <div className="flex items-center justify-between p-3 bg-white/5 border border-border rounded-lg">
                          <div className="flex items-center gap-3">
                            <FiPaperclip className="text-primary" />
                            <div>
                              <p className="text-white text-sm truncate max-w-50">
                                {selectedFile.name}
                              </p>
                              <p className="text-gray-400 text-xs">
                                {(selectedFile.size / 1024).toFixed(1)} KB
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={removeFile}
                            className="text-red-400 hover:text-red-300 transition-colors p-1"
                            disabled={isSubmitting}
                          >
                            <FiX size={18} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="w-full p-4 border-2 border-dashed border-border rounded-lg hover:border-primary/50 transition-colors text-center disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={isSubmitting}
                        >
                          <div className="flex flex-col items-center gap-2 text-gray-400">
                            <FiPaperclip size={24} />
                            <div>
                              <p className="text-sm">Click to upload a screenshot</p>
                              <p className="text-xs mt-1">PNG, JPG up to 5MB</p>
                            </div>
                          </div>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Footer */}
            <div className="p-6 pt-4 border-t border-border flex justify-end gap-3">
              {!submitStatus && (
                <>
                  <button
                    onClick={closeModal}
                    className="px-5 py-2.5 bg-white/5 text-white rounded-lg hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting || !issue.trim()}
                    className="px-5 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <FiSend />
                        Submit Report
                      </>
                    )}
                  </button>
                </>
              )}
              
              {submitStatus === 'success' && (
                <button
                  onClick={closeModal}
                  className="px-5 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
                >
                  <FiCheck />
                  Close
                </button>
              )}
              
              {submitStatus === 'error' && (
                <button
                  onClick={() => setSubmitStatus(null)}
                  className="px-5 py-2.5 bg-white/5 text-white rounded-lg hover:bg-white/10 transition-colors"
                >
                  Try Again
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <aside className={`
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
        fixed lg:relative
        w-64 h-full bg-surface
        border-r border-border
        transition-transform duration-300
        z-50
        flex flex-col
      `}>
        
        {/* Logo */}
        <div className="p-6 pb-3 border-b border-border flex items-center gap-3">
          <Logo /> 
          <h1 className="text-xl font-bold -ml-0.4">MotsePay</h1>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <NavItem
              key={item.path}
              icon={item.icon}
              to={item.path}
              label={item.label}
              isActive={location.pathname === item.path}
              badge={item.badge}
              badgeCount={item.badgeCount}
            />
          ))}
        </nav>

        {/* User Account Section */}
        <div className="pt-2 p-2 border-t border-border">
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-white/5 text-text-muted hover:text-white transition-colors group"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <FiUser />
                </div>
                <p className="text-white text-sm">Your Account</p>
              </div>
            </button>

            {/* Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-surface border border-border rounded-lg shadow-lg overflow-hidden z-50">
                <Link to="/dashboard/settings" onClick={() => setShowUserMenu(false)}>
                  <button className="flex items-center gap-3 w-full p-3 hover:bg-white/5 text-text-muted hover:text-white transition-colors">
                    <FiSettings />
                    <span>Settings</span>
                  </button>
                </Link>
                <button 
                  onClick={handleReportIssue}
                  className="flex items-center gap-3 w-full p-3 hover:bg-white/5 text-text-muted hover:text-white transition-colors"
                >
                  <FiHelpCircle />
                  <span>Report an issue</span>
                </button>
                <div className="border-t border-border"></div>
                <button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="flex items-center gap-3 w-full p-3 hover:bg-white/5 text-red-400 hover:text-red-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoggingOut ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-400"></div>
                      <span>Logging out...</span>
                    </>
                  ) : (
                    <>
                      <FiLogOut />
                      <span>Log out</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Close Button */}
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden absolute top-4 right-4 text-text-muted hover:text-white"
        >
          <FiX size={24} />
        </button>
      </aside>

      <main className="flex-1 flex flex-col overflow-y-auto">
        <div className="flex-1 p-6">
          <Outlet />
        </div>
        <Footer />
      </main>
    </div>
  );
}

function NavItem({ icon, to, label, isActive, badge, badgeCount }) {
  return (
    <Link
      to={to}
      className={`
        no-underline  
        flex items-center gap-3 p-3 rounded-lg transition-all group
        ${isActive 
          ? 'bg-white/10 text-white font-medium' 
          : 'hover:bg-white/5 text-text-muted transition-colors'
        }
      `}
    >
      <div className="relative">
        <div className={`w-6 flex justify-center ${isActive ? 'scale-110 text-white' : 'text-text-muted group-hover:text-white'}`}>
          {icon}
        </div>
        {badge && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {badgeCount > 9 ? '9+' : badgeCount}
          </span>
        )}
      </div>
      <span className={isActive ? 'text-white font-medium' : ''}>{label}</span>
    </Link>
  );
}