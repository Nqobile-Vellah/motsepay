import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from "../components/Logo";
import Footer from '../components/Footer';

export default function Cookies() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cookieCategories = [
    {
      name: "Essential",
      always: true,
      description: "Required for the service to function. Authentication, security, payment processing.",
      examples: ["session_id", "csrf_token", "payment_session"]
    },
    {
      name: "Functional",
      always: false,
      description: "Remember your preferences, language, saved properties, and dashboard settings.",
      examples: ["language", "theme", "recent_properties"]
    },
    {
      name: "Analytics",
      always: false,
      description: "Help us understand how users interact with MotsePay to improve the service.",
      examples: ["_ga", "_gid", "_gat"]
    }
  ];

  const cookieTable = [
    { name: "session_id", purpose: "Maintains your login session", duration: "Session", type: "Essential" },
    { name: "csrf_token", purpose: "Prevents cross-site request forgery", duration: "Session", type: "Essential" },
    { name: "language", purpose: "Remembers your language preference", duration: "1 year", type: "Functional" },
    { name: "recent_properties", purpose: "Stores your recently viewed properties", duration: "30 days", type: "Functional" },
    { name: "_ga", purpose: "Google Analytics - distinguishes users", duration: "2 years", type: "Analytics" },
    { name: "_gid", purpose: "Google Analytics - distinguishes users", duration: "24 hours", type: "Analytics" }
  ];

  return (
    <div className="bg-bg text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-surface/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <Logo className="w-10 h-10" />
              <span className="text-2xl font-bold">MotsePay</span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-text-muted hover:text-white transition-colors">Home</Link>
              <Link to="/about" className="text-text-muted hover:text-white transition-colors">About</Link>
              <Link to="/security" className="text-text-muted hover:text-white transition-colors">Security</Link>
              <Link to="/cookies" className="text-white border-b-2 border-primary">Cookies</Link>
              <Link to="/dashboard/home" className="text-text-muted hover:text-white transition-colors">Dashboard</Link>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <Link to="/login">
                <button className="px-5 py-2.5 text-text-muted hover:text-white transition-colors bg-transparent font-medium">
                  Log In
                </button>
              </Link>
              <Link to="/signup">
                <button className="px-5 py-2.5 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors font-medium">
                  Sign Up
                </button>
              </Link>
            </div>
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <div className="w-6 h-6 flex flex-col justify-center gap-1">
                <span className={`w-full h-0.5 bg-white transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                <span className={`w-full h-0.5 bg-white transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`w-full h-0.5 bg-white transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
              </div>
            </button>
          </div>
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4 bg-surface/95 backdrop-blur-md rounded-lg p-4">
              <Link to="/" className="block hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link to="/about" className="block hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>About</Link>
              <Link to="/security" className="block hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>Security</Link>
              <Link to="/cookies" className="block text-primary py-2" onClick={() => setMobileMenuOpen(false)}>Cookies</Link>
              <Link to="/dashboard/home" className="block hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
              <div className="pt-4 space-y-3 border-t border-border">
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full px-5 py-2.5 border border-border text-white rounded-lg hover:bg-white/5 transition-colors">
                    Log In
                  </button>
                </Link>
                <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full px-5 py-2.5 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors">
                    Sign Up
                  </button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero */}
      <div className="pt-32 pb-16 px-4 md:px-8">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <div className="mb-3">
              <span className="text-xs uppercase tracking-wider text-primary font-medium">Cookies</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-5 text-white">
              Cookie Policy
            </h1>
            <p className="text-lg text-gray-400 leading-relaxed">
              Last updated: February 12, 2026
            </p>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <div className="py-8 px-4 md:px-8 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <p className="text-gray-300 text-base leading-relaxed mb-4">
              MotsePay uses cookies and similar technologies to keep you logged in, remember your preferences, 
              and understand how you use our service. This policy explains what cookies are, how we use them, 
              and your choices.git nit
            </p>
            <p className="text-gray-400 text-sm">
              By continuing to use MotsePay, you consent to our use of essential and functional cookies. 
              Analytics cookies require your separate consent.
            </p>
          </div>
        </div>
      </div>

      {/* Cookie Categories */}
      <div className="py-12 px-4 md:px-8 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <h2 className="text-white font-medium text-lg mb-6">How we use cookies</h2>
            
            <div className="space-y-8">
              {cookieCategories.map((category, i) => (
                <div key={i} className="pb-6 border-b border-border last:border-0 last:pb-0">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-white font-medium text-md">
                      {category.name} cookies
                    </h3>
                    {category.always ? (
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                        Always active
                      </span>
                    ) : (
                      <span className="text-xs bg-white/5 text-gray-400 px-2 py-1 rounded-full">
                        Optional
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm mb-3">{category.description}</p>
                  <div className="text-xs text-gray-500">
                    Examples: {category.examples.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cookie Table */}
      <div className="py-12 px-4 md:px-8 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl">
            <h2 className="text-white font-medium text-lg mb-6">Detailed cookie list</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 text-white font-medium">Cookie</th>
                    <th className="text-left py-3 px-2 text-white font-medium">Purpose</th>
                    <th className="text-left py-3 px-2 text-white font-medium">Duration</th>
                    <th className="text-left py-3 px-2 text-white font-medium">Type</th>
                  </tr>
                </thead>
                <tbody>
                  {cookieTable.map((cookie, i) => (
                    <tr key={i} className="border-b border-border last:border-0">
                      <td className="py-3 px-2 text-gray-300 font-mono text-xs">{cookie.name}</td>
                      <td className="py-3 px-2 text-gray-400 text-xs">{cookie.purpose}</td>
                      <td className="py-3 px-2 text-gray-400 text-xs">{cookie.duration}</td>
                      <td className="py-3 px-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          cookie.type === 'Essential' ? 'bg-primary/10 text-primary' :
                          cookie.type === 'Functional' ? 'bg-blue-500/10 text-blue-400' :
                          'bg-gray-500/10 text-gray-400'
                        }`}>
                          {cookie.type}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Third-Party Cookies */}
      <div className="py-12 px-4 md:px-8 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <h2 className="text-white font-medium text-lg mb-4">Third-party cookies</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              We use Google Analytics to understand how visitors use our site. Google Analytics sets cookies 
              that help us analyze anonymous usage data. You can opt out of Google Analytics by installing 
              the official browser extension.
            </p>
            <p className="text-gray-400 text-sm">
              When you make a payment, our payment partners (PayFast/Peach Payments) may set their own 
              cookies to process your transaction. These are subject to their respective privacy policies.
            </p>
          </div>
        </div>
      </div>

      {/* Your Choices */}
      <div className="py-12 px-4 md:px-8 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <h2 className="text-white font-medium text-lg mb-4">Your choices</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Most web browsers allow you to control cookies through their settings. You can:
            </p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <span className="text-primary">—</span>
                Block all cookies (may break MotsePay functionality)
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <span className="text-primary">—</span>
                Delete existing cookies
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <span className="text-primary">—</span>
                Set preferences for specific sites
              </li>
            </ul>
            <p className="text-gray-400 text-sm">
              To opt out of Google Analytics tracking across all websites, visit{' '}
              <a 
                href="https://tools.google.com/dlpage/gaoptout" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                tools.google.com/dlpage/gaoptout
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Updates */}
      <div className="py-12 px-4 md:px-8 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <h2 className="text-white font-medium text-lg mb-4">Updates to this policy</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              We may update this Cookie Policy from time to time. If we make material changes, 
              we'll notify you via email or a notice on our website. The latest version will always 
              be posted here with the effective date.
            </p>
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="py-12 px-4 md:px-8 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <h2 className="text-white font-medium text-lg mb-4">Contact us</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-2">
              If you have questions about our use of cookies, please contact:
            </p>
            <p className="text-white text-sm">privacy@motsepay.co.bw</p>
            <p className="text-gray-500 text-xs mt-1">+267 123 4567</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}