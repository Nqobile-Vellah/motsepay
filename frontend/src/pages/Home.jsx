import { useState } from 'react';
import { FiPlus, FiHome, FiTrendingUp, FiUsers, FiCalendar, FiSettings } from 'react-icons/fi';

export default function Home() {
  // Empty state by default - no properties
  const [hasProperties, setHasProperties] = useState(false);

  const handleAddProperty = () => {
    // This would connect to your database
    // For now, just toggle the view for demo
    setHasProperties(true);
  };

  return (
    <div className="px-4 py-6 md:px-6 md:py-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-white">Welcome, User</h1>
        <p className="text-gray-400 mt-1">Your Rates, Your City</p>
      </div>

      {/* Main Content Area */}
      {hasProperties ? (
        <div className="space-y-6">
          {/* Quick Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Properties</p>
                  <p className="text-2xl font-bold text-white mt-1">--</p>
                </div>
                <FiHome className="text-primary text-xl" />
              </div>
            </div>

            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Value</p>
                  <p className="text-2xl font-bold text-white mt-1">P --</p>
                </div>
                <FiTrendingUp className="text-primary text-xl" />
              </div>
            </div>

            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Users</p>
                  <p className="text-2xl font-bold text-white mt-1">--</p>
                </div>
                <FiUsers className="text-primary text-xl" />
              </div>
            </div>

            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">This Month</p>
                  <p className="text-2xl font-bold text-white mt-1">P --</p>
                </div>
                <FiCalendar className="text-primary text-xl" />
              </div>
            </div>
          </div>

          {/* Properties Section */}
          <div className="bg-surface rounded-xl p-6 border border-border">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-white">Your Properties</h2>
            </div>

            {/* Empty Properties List Placeholder */}
<div className="text-center py-12">
  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
    <FiHome size={24} className="text-gray-400" />
  </div>
  <h3 className="text-lg font-medium text-white mb-2">No Properties Added</h3>
  <p className="text-gray-400 mb-6">Add your first property to get started</p>
  <button
    onClick={handleAddProperty}
    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
  >
    <FiPlus size={18}/>
    Add Property
  </button>
</div>
        </div>

        </div>
      ) : (
        /* EMPTY STATE - User has no properties yet */
        <div className="bg-surface rounded-xl p-8 md:p-12 border border-border">
          <div className="max-w-md mx-auto text-center">
            {/* Icon/Illustration */}
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
              <FiHome size={32} className="text-primary" />
            </div>
            
            {/* Message */}
            <h2 className="text-xl font-semibold text-white mb-3">
              Welcome to MotsePay
            </h2>
            <p className="text-gray-400 mb-8">
              Enter your property, track rates and pay today. Every contribution fixes roads, collects waste and lights up your city.
            </p>
            
            {/* Primary Action Button */}
            <button
              onClick={handleAddProperty}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium text-lg"
            >
              <FiPlus size={22} />
              Add Your First Property
            </button>
            
            {/* Help Text */}
            <div className="mt-10 pt-8 border-t border-border">
              <p className="text-sm text-text-muted">
                Stay up to date with your council rates. Get reminders. Pay faster.
              </p>
            </div>
          </div>
        </div>
      )}

  
    </div>
  );
}