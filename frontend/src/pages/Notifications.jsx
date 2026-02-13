import { useState, useEffect, useCallback } from 'react';
import { FiBell, FiSettings, FiCalendar, FiCreditCard, FiFileText, FiCheck } from 'react-icons/fi';

export default function Notifications() {
  // Function to get default notifications - moved to top
  const getDefaultNotifications = useCallback(() => {
    const now = Date.now();
    return [
      {
        id: 1,
        type: 'payment',
        title: 'Payment Received',
        message: 'Your payment of P 2,800.00 has been successfully processed.',
        time: '2 hours ago',
        read: false,
        icon: 'FiCreditCard',
        createdAt: now - (2 * 60 * 60 * 1000) // 2 hours ago
      },
      {
        id: 2,
        type: 'bill',
        title: 'New Bill Generated',
        message: 'Your rates bill for September 2026 is now available.',
        time: '1 day ago',
        read: false,
        icon: 'FiFileText',
        createdAt: now - (24 * 60 * 60 * 1000) // 1 day ago
      },
      {
        id: 3,
        type: 'reminder',
        title: 'Payment Due Soon',
        message: 'Your next payment of P 2,800.00 is due in 3 days.',
        time: '2 days ago',
        read: true,
        icon: 'FiCalendar',
        createdAt: now - (2 * 24 * 60 * 60 * 1000) // 2 days ago
      },
      {
        id: 4,
        type: 'system',
        title: 'System Update',
        message: 'New features added to your dashboard. Check them out!',
        time: '1 week ago',
        read: true,
        icon: 'FiSettings',
        createdAt: now - (7 * 24 * 60 * 60 * 1000) // 1 week ago
      },
    ];
  }, []);

  // Load notifications from localStorage or use defaults
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('notifications');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (error) {
        console.error('Error parsing notifications from localStorage:', error);
        return getDefaultNotifications();
      }
    }
    return getDefaultNotifications();
  });

  // Save to localStorage whenever notifications change
  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Auto-cleanup old notifications (older than 30 days)
  useEffect(() => {
    const cleanupOldNotifications = () => {
      const now = Date.now();
      const thirtyDaysAgo = now - (30 * 24 * 60 * 60 * 1000);
      const filtered = notifications.filter(notification => 
        notification.createdAt > thirtyDaysAgo
      );
      
      if (filtered.length !== notifications.length) {
        setNotifications(filtered);
      }
    };

    // Cleanup on mount and every hour
    cleanupOldNotifications();
    const interval = setInterval(cleanupOldNotifications, 60 * 60 * 1000); // Every hour
    
    return () => clearInterval(interval);
  }, [notifications]);

  // Mark single notification as read
  const markAsRead = useCallback((id) => {
    setNotifications(prev => prev.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ));
  }, []);

  // Auto-mark as read when notification is viewed for 3 seconds
  useEffect(() => {
    const autoMarkAsRead = () => {
      const unreadNotifications = notifications.filter(n => !n.read);
      if (unreadNotifications.length > 0) {
        // Mark as read after 3 seconds of being on the page
        const timeout = setTimeout(() => {
          setNotifications(prev => prev.map(notification => 
            !notification.read ? { ...notification, read: true } : notification
          ));
        }, 3000);
        
        return () => clearTimeout(timeout);
      }
    };

    return autoMarkAsRead();
  }, [notifications]);

  // Calculate unread count
  const unreadCount = notifications.filter(n => !n.read).length;

  // Get icon component based on string
  const getIcon = useCallback((iconName) => {
    switch(iconName) {
      case 'FiCreditCard':
        return <FiCreditCard className="text-green-500" />;
      case 'FiFileText':
        return <FiFileText className="text-blue-500" />;
      case 'FiCalendar':
        return <FiCalendar className="text-yellow-500" />;
      case 'FiSettings':
        return <FiSettings className="text-purple-500" />;
      default:
        return <FiBell className="text-gray-500" />;
    }
  }, []);

  // Format relative time
  const formatTime = useCallback((createdAt) => {
    const now = Date.now(); // Moved inside function to fix ESLint error
    const diff = now - createdAt;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(diff / (1000 * 60 * 60 * 24 * 7));

    if (minutes < 60) return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;
    if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
    if (days < 7) return `${days} ${days === 1 ? 'day' : 'days'} ago`;
    if (weeks < 4) return `${weeks} ${weeks === 1 ? 'week' : 'weeks'} ago`;
    return 'Over a month ago';
  }, []);

  return (
    <div className="px-4 py-6 md:px-6 md:py-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">Notifications</h1>
            <p className="text-gray-400 mt-1">Stay updated with your account activity</p>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <FiBell size={20} className="text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">Recent Notifications</h2>
                <p className="text-gray-400 text-sm">
                  {unreadCount} unread • {notifications.length} total
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="divide-y divide-border">
          {notifications.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                <FiCheck size={24} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">All caught up!</h3>
              <p className="text-gray-400">No notifications at the moment.</p>
              <p className="text-gray-500 text-sm mt-2">Notifications auto-clear after 30 days</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-6 transition-colors ${!notification.read ? 'bg-white/5' : 'hover:bg-white/5'}`}
              >
                <div className="flex gap-4">
                  {/* Icon */}
                  <div className="shrink-0">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                      {getIcon(notification.icon)}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className={`font-medium ${!notification.read ? 'text-white' : 'text-gray-300'}`}>
                          {notification.title}
                        </h3>
                        <p className="text-gray-400 mt-1">{notification.message}</p>
                      </div>
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="text-gray-500 hover:text-white transition-colors"
                      >
                        {notification.read ? (
                          <FiCheck size={16} />
                        ) : (
                          <div className="w-3 h-3 rounded-full bg-primary"></div>
                        )}
                      </button>
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-gray-500 text-sm">{formatTime(notification.createdAt)}</span>
                      {!notification.read && (
                        <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                          New
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}