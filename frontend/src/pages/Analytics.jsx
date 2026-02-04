import { useState } from 'react';
import { FiTrendingUp, FiDollarSign, FiUsers, FiHome, FiCalendar, FiBarChart2, FiEye, FiDownload } from 'react-icons/fi';

export default function Analytics() {
  // State for tracking if user has data
  const [hasData, setHasData] = useState(false);

  const handleGenerateData = () => {
    // This would connect to your database
    // For now, just toggle the view for demo
    setHasData(true);
  };

  return (
    <div className="px-4 py-6 md:px-6 md:py-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-white">Analytics Overview</h1>
        <p className="text-gray-400 mt-1">Complete view of your property portfolio performance</p>
      </div>

      {/* Main Content Area */}
      {hasData ? (
        /* Data Exists View */
        <div className="space-y-6">
          {/* Performance Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Portfolio Value</p>
                  <p className="text-2xl font-bold text-white mt-1">P --</p>
                </div>
                <FiTrendingUp className="text-primary text-xl" />
              </div>
              <div className="mt-3 text-green-500 text-sm flex items-center">
                <span>+2.4%</span>
                <span className="text-gray-400 ml-2">this month</span>
              </div>
            </div>

            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Monthly Revenue</p>
                  <p className="text-2xl font-bold text-white mt-1">P --</p>
                </div>
                <FiCreditCard className="text-primary text-xl" />
              </div>
              <div className="mt-3 text-green-500 text-sm flex items-center">
                <span>+5.1%</span>
                <span className="text-gray-400 ml-2">vs last month</span>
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
              <div className="mt-3 text-blue-500 text-sm flex items-center">
                <span>94%</span>
                <span className="text-gray-400 ml-2">target achieved</span>
              </div>
            </div>

            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Active Properties</p>
                  <p className="text-2xl font-bold text-white mt-1">--</p>
                </div>
                <FiHome className="text-primary text-xl" />
              </div>
              <div className="mt-3 text-yellow-500 text-sm flex items-center">
                <span>--</span>
                <span className="text-gray-400 ml-2">vacant units</span>
              </div>
            </div>
          </div>

          {/* Charts & Analytics Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Chart Placeholder */}
            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-white">Revenue Trend</h2>
                <button className="flex items-center gap-2 text-gray-400 hover:text-white text-sm">
                  <FiCalendar size={16} />
                  This Month
                </button>
              </div>
              <div className="h-64 bg-white/5 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <FiBarChart2 size={48} className="text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">Chart will display here</p>
                  <p className="text-gray-500 text-sm mt-2">Connect to database to view analytics</p>
                </div>
              </div>
            </div>

            {/* Property Performance */}
            <div className="bg-surface rounded-xl p-6 border border-border">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-white">Top Performing Properties</h2>
                <button className="flex items-center gap-2 text-gray-400 hover:text-white text-sm">
                  <FiEye size={16} />
                  View All
                </button>
              </div>
              <div className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <FiHome className="text-primary" />
                      </div>
                      <div>
                        <p className="text-white font-medium">Property {item}</p>
                        <p className="text-gray-400 text-sm">--% occupancy</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-medium">P --</p>
                      <p className="text-green-500 text-sm">+--%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-surface rounded-xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-white mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <button className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-left group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <FiDownload className="text-primary" />
                </div>
                <p className="text-white font-medium">Export Report</p>
                <p className="text-gray-400 text-sm mt-1">Download monthly analytics</p>
              </button>

              <button className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-left group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <FiBarChart2 className="text-primary" />
                </div>
                <p className="text-white font-medium">View Insights</p>
                <p className="text-gray-400 text-sm mt-1">Detailed performance analysis</p>
              </button>

              <button className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-left group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <FiCalendar className="text-primary" />
                </div>
                <p className="text-white font-medium">Schedule Report</p>
                <p className="text-gray-400 text-sm mt-1">Set up automated reports</p>
              </button>

              <button className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-left group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <FiEye className="text-primary" />
                </div>
                <p className="text-white font-medium">Compare Periods</p>
                <p className="text-gray-400 text-sm mt-1">Year-over-year analysis</p>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* EMPTY STATE - No overview data yet */
        <div className="bg-surface rounded-xl p-8 md:p-12 border border-border">
          <div className="max-w-md mx-auto text-center">
            {/* Icon/Illustration */}
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
              <FiBarChart2 size={32} className="text-primary" />
            </div>
            
            {/* Message */}
            <h2 className="text-xl font-semibold text-white mb-3">
              Analytics 
            </h2>
            <p className="text-gray-400 mb-8">
              Start adding properties to unlock powerful analytics and performance insights for your portfolio.
            </p>
            
            {/* Primary Action Button */}
            <button
              onClick={handleGenerateData}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium text-lg"
            >
              <FiTrendingUp size={22} />
              Generate Overview
            </button>
            
            {/* Help Text */}
            <div className="mt-10 pt-8 border-t border-border">
              <p className="text-sm text-text-muted">
                Once you have properties, this page will show revenue trends, occupancy rates, and portfolio performance.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Feature Highlights (Only in empty state) */}
      {!hasData && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface/50 rounded-xl p-6 border border-border">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <FiTrendingUp className="text-primary" size={20} />
            </div>
            <h3 className="text-white font-medium mb-2">Performance Analytics</h3>
            <p className="text-gray-400 text-sm">Track ROI, occupancy rates, and revenue growth over time</p>
          </div>

          <div className="bg-surface/50 rounded-xl p-6 border border-border">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <FiBarChart2 className="text-primary" size={20} />
            </div>
            <h3 className="text-white font-medium mb-2">Visual Reports</h3>
            <p className="text-gray-400 text-sm">Interactive charts and graphs for data visualization</p>
          </div>

          <div className="bg-surface/50 rounded-xl p-6 border border-border">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <FiDownload className="text-primary" size={20} />
            </div>
            <h3 className="text-white font-medium mb-2">Export Data</h3>
            <p className="text-gray-400 text-sm">Download reports in PDF, Excel, or CSV formats</p>
          </div>
        </div>
      )}
    </div>
  );
}