import { useState } from 'react';
import { FiPlus, FiHome, FiMapPin, FiDollarSign, FiUsers, FiCheckCircle, FiEdit2, FiTrash2 } from 'react-icons/fi';

export default function Properties() {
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
        <h1 className="text-2xl md:text-3xl font-bold text-white">Property Management</h1>
        <p className="text-gray-400 mt-1">View and manage all your properties</p>
      </div>

      {/* Main Content Area */}
      {hasProperties ? (
        /* Properties Exist View */
        <div className="space-y-6">
          {/* Property Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Active Properties</p>
                  <p className="text-2xl font-bold text-white mt-1">--</p>
                </div>
                <FiHome className="text-primary text-xl" />
              </div>
            </div>

            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Occupancy Rate</p>
                  <p className="text-2xl font-bold text-white mt-1">--%</p>
                </div>
                <FiUsers className="text-primary text-xl" />
              </div>
            </div>

            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Monthly Revenue</p>
                  <p className="text-2xl font-bold text-white mt-1">P --</p>
                </div>
                <FiDollarSign className="text-primary text-xl" />
              </div>
            </div>

            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Maintenance Due</p>
                  <p className="text-2xl font-bold text-white mt-1">--</p>
                </div>
                <FiCheckCircle className="text-primary text-xl" />
              </div>
            </div>
          </div>

          {/* Properties List Header */}
          <div className="bg-surface rounded-xl p-6 border border-border">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-white">All Properties</h2>
              <button
                onClick={handleAddProperty}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
              >
                <FiPlus size={18} />
                Add Property
              </button>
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
                <FiPlus size={18} />
                Add Property
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* EMPTY STATE - No properties yet */
        <div className="bg-surface rounded-xl p-8 md:p-12 border border-border">
          <div className="max-w-md mx-auto text-center">
            {/* Icon/Illustration */}
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
              <FiHome size={32} className="text-primary" />
            </div>
            
            {/* Message */}
            <h2 className="text-xl font-semibold text-white mb-3">
              Your Property Portfolio
            </h2>
            <p className="text-gray-400 mb-8">
              You haven't added any properties yet. Start building your real estate portfolio by adding your first property.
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
                Keep track of all your properties and property value all in one place.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Quick Tips Section (Only in empty state) */}
      {!hasProperties && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface/50 rounded-xl p-6 border border-border">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <FiMapPin className="text-primary" size={20} />
            </div>
            <h3 className="text-white font-medium mb-2">Property Details</h3>
            <p className="text-gray-400 text-sm">Add addresses, photos, and property specifications</p>
          </div>

          <div className="bg-surface/50 rounded-xl p-6 border border-border">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <FiUsers className="text-primary" size={20} />
            </div>
            <h3 className="text-white font-medium mb-2">Property Management</h3>
            <p className="text-gray-400 text-sm">Manage property details and payments</p>
          </div>

          <div className="bg-surface/50 rounded-xl p-6 border border-border">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <FiDollarSign className="text-primary" size={20} />
            </div>
            <h3 className="text-white font-medium mb-2">Financial Tracking</h3>
            <p className="text-gray-400 text-sm">Monitor rent collection, expenses, and ROI</p>
          </div>
        </div>
      )}
    </div>
  );
}