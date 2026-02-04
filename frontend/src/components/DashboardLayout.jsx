import { useState } from 'react';
import { FiMenu, FiMapPin, FiX, FiHome, FiLayers, FiBell, FiCreditCard, FiUser, FiSettings, FiHelpCircle, FiLogOut } from 'react-icons/fi';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import Footer from './Footer'

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

const menuItems = [
  { icon: <FiHome />, path: '/dashboard/home', label: 'Home' },
  { icon: <FiMapPin />, path: '/dashboard/properties', label: 'Properties' },
  { icon: <FiLayers/>, path: '/dashboard/analytics', label: 'Analytics' },
  { icon: <FiCreditCard />, path: '/dashboard/payments', label: 'Payments' },
  { icon: <FiBell />, path: '/dashboard/notifications', label: 'Notifications', badge: true },
];

  const handleLogout = () => {
    // Set logging out state to show loading
    setIsLoggingOut(true);
    
    // Wait 0.5 seconds before navigating
    setTimeout(() => {
      navigate('/');
    }, 500);
  };

  return (
    <div className="flex h-screen bg-bg">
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
            />
          ))}
        </nav>

        {/* User Account Section */}
        <div className="pt-2 p-2 border-t border-border ">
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
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-surface border border-border rounded-lg shadow-lg overflow-hidden">
                <button className="flex items-center gap-3 w-full p-3 hover:bg-white/5 text-text-muted hover:text-white transition-colors">
                  <FiSettings />
                  <span>Settings</span>
                </button>
                <button className="flex items-center gap-3 w-full p-3 hover:bg-white/5 text-text-muted hover:text-white transition-colors">
                  <FiHelpCircle />
                  <span>Support</span>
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
  {/* Content area with padding */}
  <div className="flex-1 p-6">
    <Outlet />
  </div>
  
  {/* Footer at bottom */}
  <Footer />
</main>
    </div>
  );
}

function NavItem({ icon, to, label, isActive }) {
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
      <div className={`w-6 flex justify-center ${isActive ? 'scale-110 text-white' : 'text-text-muted group-hover:text-white'}`}>
        {icon}
      </div>
      <span className={isActive ? 'text-white font-medium' : ''}>{label}</span>
    </Link>
  );
}