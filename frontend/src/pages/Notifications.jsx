import { useState } from 'react';
import { FiBell, FiCheckCircle, FiXCircle, FiSettings, FiCalendar, FiCreditCard, FiFileText } from 'react-icons/fi';

export default function Notifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'payment',
      title: 'Payment Received',
      message: 'Your payment of P 2,800.00 has been successfully processed.',
      time: '2 hours ago',
      read: false,
      icon: <FiCreditCard className="text-green-500" />
    },
    {
      id: 2,
      type: 'bill',
      title: 'New Bill Generated',
      message: 'Your rates bill for September 2026 is now available.',
      time: '1 day ago',
      read: false,
      icon: <FiFileText className="text-blue-500" />
    },
    {
      id: 3,
      type: 'reminder',
      title: 'Payment Due Soon',
      message: 'Your next payment of P 2,800.00 is due in 3 days.',
      time: '2 days ago',
      read: true,
      icon: <FiCalendar className="text-yellow-500" />
    },
    {
      id: 4,
      type: 'system',
      title: 'System Update',
      message: 'New features added to your dashboard. Check them out!',
      time: '1 week ago',
      read: true,
      icon: <FiSettings className="text-purple-500" />
    },
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="px-4 py-6 md:px-6 md:py-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">Notifications</h1>
            <p className="text-gray-400 mt-1">Stay updated with your account activity</p>
          </div>
          <div className="flex gap-2">
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="px-4 py-2 bg-white/5 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              >
                Mark all as read
              </button>
            )}
            {notifications.length > 0 && (
              <button
                onClick={clearAll}
                className="px-4 py-2 bg-red-500/10 text-red-400 hover:text-red-300 rounded-lg hover:bg-red-500/20 transition-colors"
              >
                Clear all
              </button>
            )}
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
                <FiCheckCircle size={24} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">All caught up!</h3>
              <p className="text-gray-400">No new notifications at the moment.</p>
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
                      {notification.icon}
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
                          <FiCheckCircle size={16} />
                        ) : (
                          <div className="w-3 h-3 rounded-full bg-primary"></div>
                        )}
                      </button>
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-gray-500 text-sm">{notification.time}</span>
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