import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from "../components/Logo";
import Footer from '../components/Footer';

export default function Security() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const securityFeatures = [
    {
      title: "Encryption at rest and in transit",
      description: "AES-256 for stored data. TLS 1.3 for all data moving between your device and our servers."
    },
    {
      title: "Multi-factor authentication",
      description: "SMS, authenticator apps, or hardware tokens. Optional but strongly recommended."
    },
    {
      title: "Real-time fraud monitoring",
      description: "Automated systems flag unusual activity. You're alerted immediately."
    },
    {
      title: "Regular third-party audits",
      description: "Independent security firms test our systems annually. Reports are available upon request."
    }
  ];

  const compliance = [
    "PCI DSS Level 1 compliant",
    "Botswana Data Protection Act registered",
    "ISO 27001 certified (in progress)",
    "GDPR readiness for international users"
  ];

  const securityPractices = [
    {
      category: "Encryption",
      items: [
        "TLS 1.3 for all data in transit",
        "AES-256 for data at rest",
        "bcrypt + salt for passwords",
        "Key rotation every 90 days"
      ]
    },
    {
      category: "Access",
      items: [
        "Role-based access control",
        "MFA support",
        "Session timeouts after 30 minutes",
        "Login attempt limiting"
      ]
    },
    {
      category: "Monitoring",
      items: [
        "24/7 intrusion detection",
        "Automated threat response",
        "Weekly vulnerability scans",
        "Penetration testing quarterly"
      ]
    },
    {
      category: "Infrastructure",
      items: [
        "ISO 27001 certified data centers",
        "Daily encrypted backups",
        "Multi-region redundancy",
        "99.99% uptime SLA"
      ]
    }
  ];

  const faq = [
    {
      q: "Do you store my payment card details?",
      a: "No. We use tokenization through our payment partners. We never see or store your full card number."
    },
    {
      q: "Can I export or delete my data?",
      a: "Yes. Account settings allow full data export. Deletion requests are processed within 30 days."
    },
    {
      q: "Have you ever had a breach?",
      a: "Zero security incidents since launch in 2026. We maintain a public transparency log."
    },
    {
      q: "Is my property information shared?",
      a: "Only with your municipality to verify ownership and process payments. Never sold or used for marketing."
    }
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
              <Link to="/security" className="text-white border-b-2 border-primary">Security</Link>
              <a href="/#features" className="text-text-muted hover:text-white transition-colors">Features</a>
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
              <Link to="/security" className="block text-primary py-2" onClick={() => setMobileMenuOpen(false)}>Security</Link>
              <a href="/#features" className="block hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>Features</a>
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

      {/* Hero - matches footer container/padding */}
      <div className="pt-32 pb-16 px-4 md:px-8">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <div className="mb-3">
              <span className="text-xs uppercase tracking-wider text-primary font-medium">Security</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-5 text-white">
              Your data is encrypted. Always.
            </h1>
            <p className="text-lg text-gray-400 leading-relaxed max-w-2xl">
              We don't take shortcuts. Every connection, every server, every line of code 
              is built with security as the default, not an afterthought.
            </p>
          </div>
        </div>
      </div>

      {/* Security Features - linear, one per row */}
      <div className="py-8 px-4 md:px-8 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            {securityFeatures.map((feature, i) => (
              <div key={i} className="py-6 border-b border-border last:border-0">
                <h3 className="text-white font-medium text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Compliance - linear list */}
      <div className="py-12 px-4 md:px-8 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <h2 className="text-white font-medium text-lg mb-5">Compliance & certifications</h2>
            <div className="space-y-3">
              {compliance.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  <span className="text-gray-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Security Practices - linear categories */}
      <div className="py-12 px-4 md:px-8 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <h2 className="text-white font-medium text-lg mb-6">Security practices</h2>
            <div className="space-y-8">
              {securityPractices.map((practice, i) => (
                <div key={i} className="pb-6 border-b border-border last:border-0 last:pb-0">
                  <h3 className="text-white font-medium text-md mb-3">{practice.category}</h3>
                  <ul className="space-y-2">
                    {practice.items.map((item, j) => (
                      <li key={j} className="text-gray-400 text-sm flex items-start gap-2">
                        <span className="text-primary">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ - linear */}
      <div className="py-12 px-4 md:px-8 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <h2 className="text-white font-medium text-lg mb-6">Frequently asked questions</h2>
            <div className="space-y-6">
              {faq.map((item, i) => (
                <div key={i} className="pb-6 border-b border-border last:border-0 last:pb-0">
                  <h3 className="text-white font-medium text-md mb-2">{item.q}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA - gradient, same container/padding as footer */}
      <div className="py-16 px-4 md:px-8">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <div className="bg-gradient-to-br from-primary/20 via-surface to-primary/10 rounded-2xl p-10 border border-white/5">
              <h2 className="text-2xl font-semibold text-white mb-3">
                Security isn't a feature. It's the foundation.
              </h2>
              <p className="text-gray-400 text-sm mb-6 max-w-lg">
                We treat your data the way we'd want ours treated. No exceptions.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/signup">
                  <button className="px-5 py-2.5 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors text-sm font-medium">
                    Create free account
                  </button>
                </Link>
                <Link to="/contact">
                  <button className="px-5 py-2.5 rounded-full border border-border text-gray-300 hover:text-white hover:border-white/30 transition-colors text-sm font-medium">
                    Contact security
                  </button>
                </Link>
              </div>
              <p className="text-gray-500 text-xs mt-4">
                security@motsepay.co.bw • PGP key available
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer - exactly as provided */}
      <Footer />
    </div>
  );
}