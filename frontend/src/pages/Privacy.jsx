import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronRight, FiChevronUp } from 'react-icons/fi';
import Logo from "../components/Logo";
import Footer from "../components/Footer"

export default function Privacy() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('introduction');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
      
      setShowScrollTop(window.scrollY > 400);
      
      const sections = [
        'introduction',
        'information-we-collect',
        'how-we-use',
        'sharing',
        'data-security',
        'your-rights',
        'cookies',
        'children',
        'changes',
        'contact'
      ];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  const tableOfContents = [
    { id: 'introduction', title: '1. Introduction' },
    { id: 'information-we-collect', title: '2. Information We Collect' },
    { id: 'how-we-use', title: '3. How We Use Your Information' },
    { id: 'sharing', title: '4. Information Sharing' },
    { id: 'data-security', title: '5. Data Security & Retention' },
    { id: 'your-rights', title: '6. Your Rights' },
    { id: 'cookies', title: '7. Cookies & Tracking' },
    { id: 'children', title: '8. Children\'s Privacy' },
    { id: 'changes', title: '9. Changes to This Policy' },
    { id: 'contact', title: '10. Contact Us' },
  ];

  return (
    <div className="bg-bg">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-surface/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <Logo/>
              <span className="text-2xl font-bold text-white">MotsePay</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-text-muted hover:text-white transition-colors">Home</Link>
              <a href="/#features" className="text-text-muted hover:text-white transition-colors">Features</a>
              <a href="/#how-it-works" className="text-text-muted hover:text-white transition-colors">How it Works</a>
              <Link to="/dashboard/home" className="text-text-muted hover:text-white transition-colors">Dashboard</Link>
            </div>

            {/* CTA Buttons */}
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

            {/* Mobile Menu Button */}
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

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4 bg-surface/95 backdrop-blur-md rounded-lg p-4">
              <Link to="/" className="block hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <a href="/#features" className="block hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>Features</a>
              <a href="/#how-it-works" className="block hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>How it Works</a>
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

      {/* Main Content */}
      <div className="pt-24 pb-16 px-4 md:px-8">
        <div className="container mx-auto max-w-full">
          
          {/* Header */}
          <div className="mb-10 pb-6 border-b border-border">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3">Privacy Policy</h1>
            <div className="flex flex-col md:flex-row md:items-center gap-2">
              <p className="text-gray-400">Last Updated: February 11, 2026</p>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left Column - Content */}
            <div className="lg:w-2/3 space-y-12">
              
              {/* 1. Introduction */}
              <section id="introduction" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">1</span>
                  Introduction
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    At MotsePay, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our property rates payment platform, website, and mobile applications (collectively, the "<span className="text-white font-medium">Service</span>").
                  </p>
                  <p>
                    Please read this Privacy Policy carefully. By accessing or using the Service, you acknowledge that you have read, understood, and agree to be bound by all the terms outlined in this Privacy Policy. If you do not agree with our policies and practices, please do not use our Service.
                  </p>
                  <p>
                    This Privacy Policy is incorporated into and forms part of our <Link to="/terms" className="text-primary hover:underline font-medium">Terms of Use</Link>.
                  </p>
                  
                  <div className="mt-6 p-5 bg-surface rounded-xl border border-border">
                    <h3 className="text-lg font-semibold text-white mb-3">Our Commitment</h3>
                    <p className="text-gray-300">
                      We are committed to protecting your personal information and being transparent about what we collect and how we use it. We comply with the Botswana Data Protection Act and other applicable privacy laws.
                    </p>
                  </div>
                </div>
              </section>

              {/* 2. Information We Collect */}
              <section id="information-we-collect" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">2</span>
                  Information We Collect
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <h3 className="text-lg font-semibold text-white">Information You Provide</h3>
                  <p>We collect information you voluntarily provide when you:</p>
                  <ul className="list-disc pl-6 space-y-2 mt-2">
                    <li>Create an account (name, email address, phone number, password)</li>
                    <li>Add properties (property assessment roll number, address, title deed information)</li>
                    <li>Make payments (bank account details, payment card information - processed securely by our payment partners)</li>
                    <li>Contact customer support (your inquiries and communications with us)</li>
                    <li>Complete verification processes (government ID, proof of ownership)</li>
                  </ul>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Information Automatically Collected</h3>
                  <p>When you use our Service, we may automatically collect:</p>
                  <ul className="list-disc pl-6 space-y-2 mt-2">
                    <li><span className="text-white">Device Information:</span> IP address, browser type, operating system, device identifiers</li>
                    <li><span className="text-white">Usage Data:</span> Pages visited, features used, payment history, time spent on Service</li>
                    <li><span className="text-white">Location Information:</span> General location based on IP address (not precise GPS)</li>
                    <li><span className="text-white">Cookies and Similar Technologies:</span> As described in Section 7</li>
                  </ul>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Information from Third Parties</h3>
                  <p>
                    We may receive information about you from:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 mt-2">
                    <li><span className="text-white">Municipal Partners:</span> Gaborone City Council and other participating municipalities (property ownership, billing information, payment history)</li>
                    <li><span className="text-white">Payment Processors:</span> Payment confirmation and transaction IDs (we do not receive full payment card numbers)</li>
                    <li><span className="text-white">Verification Services:</span> Identity verification and fraud prevention services</li>
                  </ul>
                </div>
              </section>

              {/* 3. How We Use Your Information */}
              <section id="how-we-use" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">3</span>
                  How We Use Your Information
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>We use your information for the following purposes:</p>
                  
                  <div className="grid grid-cols-1 gap-4 mt-4">
                    <div className="bg-surface/50 p-4 rounded-lg border border-border">
                      <h4 className="text-white font-medium mb-2">To Provide and Maintain the Service</h4>
                      <p className="text-gray-400 text-sm">Process payments, verify property ownership, display billing information, send receipts and payment confirmations.</p>
                    </div>
                    
                    <div className="bg-surface/50 p-4 rounded-lg border border-border">
                      <h4 className="text-white font-medium mb-2">To Improve and Personalize</h4>
                      <p className="text-gray-400 text-sm">Customize your experience, develop new features, analyze usage patterns, and optimize performance.</p>
                    </div>
                    
                    <div className="bg-surface/50 p-4 rounded-lg border border-border">
                      <h4 className="text-white font-medium mb-2">To Communicate With You</h4>
                      <p className="text-gray-400 text-sm">Send payment reminders, service updates, security alerts, and respond to your inquiries.</p>
                    </div>
                    
                    <div className="bg-surface/50 p-4 rounded-lg border border-border">
                      <h4 className="text-white font-medium mb-2">For Security and Fraud Prevention</h4>
                      <p className="text-gray-400 text-sm">Detect and prevent unauthorized access, verify identities, and protect against fraudulent transactions.</p>
                    </div>
                    
                    <div className="bg-surface/50 p-4 rounded-lg border border-border">
                      <h4 className="text-white font-medium mb-2">To Comply with Legal Obligations</h4>
                      <p className="text-gray-400 text-sm">Meet regulatory requirements, respond to legal requests, and enforce our Terms of Use.</p>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-5 bg-primary/5 border border-primary/20 rounded-lg">
                    <p className="text-white font-medium flex items-center gap-2">
                      We will never sell your personal information to third parties.
                    </p>
                  </div>
                </div>
              </section>

              {/* 4. Information Sharing */}
              <section id="sharing" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">4</span>
                  Information Sharing
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>We share your information only in the following circumstances:</p>
                  
                  <h3 className="text-lg font-semibold text-white mt-4">Municipal Partners</h3>
                  <p>
                    We share your property information, payment records, and transaction history with Gaborone City Council and other participating municipalities to verify payments, update billing records, and provide the Service. This sharing is essential to the core function of MotsePay.
                  </p>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Service Providers</h3>
                  <p>
                    We engage trusted third-party companies to perform services on our behalf, including:
                  </p>
                  <ul className="list-disc pl-6 space-y-1 mt-2">
                    <li>Payment processing (Botswana-based and international payment gateways)</li>
                    <li>Cloud hosting and data storage</li>
                    <li>Customer support tools</li>
                    <li>Analytics and performance monitoring</li>
                    <li>Email and SMS communications</li>
                  </ul>
                  <p className="mt-2">These providers are contractually obligated to protect your information and use it only for the services they perform for us.</p>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Legal Requirements</h3>
                  <p>
                    We may disclose your information if required to do so by law or in response to valid requests by public authorities (e.g., a court order, subpoena, or government agency). We will notify you of such requests when permitted by law.
                  </p>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Business Transfers</h3>
                  <p>
                    If MotsePay is involved in a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction. We will notify you via email and/or a prominent notice on our Service of any change in ownership or use of your information.
                  </p>
                  
                  <h3 className="text-lg font-semibold mt-6 text-danger">We Do Not Share:</h3>
                  <ul className="list-disc pl-6 space-y-1 mt-2">
                    <li>Your payment card details with third parties (payment processing is handled by PCI DSS-compliant partners)</li>
                    <li>Your personal information for marketing or advertising purposes</li>
                    <li>Your data with data brokers or data enrichment services</li>
                  </ul>
                </div>
              </section>

              {/* 5. Data Security & Retention */}
              <section id="data-security" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">5</span>
                  Data Security & Retention
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <h3 className="text-lg font-semibold text-white">Security Measures</h3>
                  <p>
                    We implement appropriate technical and organizational security measures to protect your personal information, including:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 mt-2">
                    <li>Encryption of data in transit (TLS/SSL) and at rest (AES-256)</li>
                    <li>Regular security assessments and penetration testing</li>
                    <li>Access controls and multi-factor authentication for our employees</li>
                    <li>PCI DSS compliance for payment processing</li>
                    <li>24/7 monitoring for unauthorized access attempts</li>
                  </ul>
                  <p className="mt-2">
                    While we strive to protect your information, no method of transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute security.
                  </p>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Data Retention</h3>
                  <p>
                    We retain your personal information for as long as your account is active or as needed to provide you the Service. We may retain certain information after account closure:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 mt-2">
                    <li><span className="text-white">Payment Records:</span> Retained for 7 years to comply with Botswana tax and financial regulations</li>
                    <li><span className="text-white">Transaction History:</span> Retained for 5 years for dispute resolution and fraud prevention</li>
                    <li><span className="text-white">Account Information:</span> Retained for 2 years after account closure unless otherwise required by law</li>
                  </ul>
                </div>
              </section>

              {/* 6. Your Rights */}
              <section id="your-rights" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">6</span>
                  Your Rights
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>Under Botswana's Data Protection Act and applicable privacy laws, you have the following rights:</p>
                  
                  <div className="grid grid-cols-1 gap-4 mt-4">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-primary text-sm">✓</span>
                      </div>
                      <div>
                        <h4 className="text-white font-medium">Right to Access</h4>
                        <p className="text-gray-400 text-sm">Request a copy of the personal information we hold about you.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-primary text-sm">✓</span>
                      </div>
                      <div>
                        <h4 className="text-white font-medium">Right to Rectification</h4>
                        <p className="text-gray-400 text-sm">Request correction of inaccurate or incomplete information.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-primary text-sm">✓</span>
                      </div>
                      <div>
                        <h4 className="text-white font-medium">Right to Erasure</h4>
                        <p className="text-gray-400 text-sm">Request deletion of your personal information, subject to legal retention requirements.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-primary text-sm">✓</span>
                      </div>
                      <div>
                        <h4 className="text-white font-medium">Right to Restriction</h4>
                        <p className="text-gray-400 text-sm">Request that we limit the processing of your information.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-primary text-sm">✓</span>
                      </div>
                      <div>
                        <h4 className="text-white font-medium">Right to Data Portability</h4>
                        <p className="text-gray-400 text-sm">Request transfer of your information to another service provider.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-primary text-sm">✓</span>
                      </div>
                      <div>
                        <h4 className="text-white font-medium">Right to Object</h4>
                        <p className="text-gray-400 text-sm">Object to processing based on legitimate interests or direct marketing.</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-5 bg-surface rounded-xl border border-border">
                    <h4 className="text-white font-medium mb-2">How to Exercise Your Rights</h4>
                    <p className="text-gray-400 text-sm mb-3">
                      To exercise any of these rights, please contact us at privacy@motsepay.co.bw. We will respond to your request within 30 days.
                    </p>
                    <p className="text-gray-400 text-xs">
                      You also have the right to lodge a complaint with the Botswana Data Protection Authority.
                    </p>
                  </div>
                </div>
              </section>

              {/* 7. Cookies & Tracking */}
              <section id="cookies" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">7</span>
                  Cookies & Tracking
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    We use cookies and similar tracking technologies to enhance your experience, analyze usage patterns, and improve our Service.
                  </p>
                  
                  <h3 className="text-lg font-semibold text-white mt-4">What Are Cookies?</h3>
                  <p>
                    Cookies are small text files stored on your device when you visit a website. They help us remember your preferences and understand how you interact with our Service.
                  </p>
                  
                  <h3 className="text-lg font-semibold text-white mt-4">Types of Cookies We Use</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-gray-300">
                      <thead className="bg-white/5">
                        <tr>
                          <th className="px-4 py-3 text-left text-white font-medium">Type</th>
                          <th className="px-4 py-3 text-left text-white font-medium">Purpose</th>
                          <th className="px-4 py-3 text-left text-white font-medium">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        <tr>
                          <td className="px-4 py-3 text-white">Essential</td>
                          <td className="px-4 py-3">Authentication, security, payment processing</td>
                          <td className="px-4 py-3">Session / Persistent</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3 text-white">Functional</td>
                          <td className="px-4 py-3">Remember preferences, language settings</td>
                          <td className="px-4 py-3">1 year</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3 text-white">Analytics</td>
                          <td className="px-4 py-3">Usage patterns, performance monitoring</td>
                          <td className="px-4 py-3">2 years</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Your Cookie Choices</h3>
                  <p>
                    You can control cookies through your browser settings. However, disabling certain cookies may affect your ability to use some features of our Service.
                  </p>
                  <p>
                    For more detailed information about our use of cookies, please see our <Link to="/cookies" className="text-primary hover:underline">Cookie Policy</Link>.
                  </p>
                </div>
              </section>

              {/* 8. Children's Privacy */}
              <section id="children" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">8</span>
                  Children's Privacy
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    Our Service is not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately.
                  </p>
                  <p>
                    If we become aware that we have collected personal information from a child without verification of parental consent, we will take steps to delete that information.
                  </p>
                </div>
              </section>

              {/* 9. Changes to This Policy */}
              <section id="changes" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">9</span>
                  Changes to This Policy
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    We may update this Privacy Policy from time to time to reflect changes in our practices, legal requirements, or operational requirements. We will notify you of any material changes by:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Posting the updated Privacy Policy on this page with a revised "Last Updated" date</li>
                    <li>Sending an email notification to the address associated with your account</li>
                    <li>Displaying a prominent notice within the Service</li>
                  </ul>
                  <p className="mt-4">
                    Your continued use of the Service after the effective date of the revised Privacy Policy constitutes your acceptance of the changes. If you do not agree with the changes, you should discontinue using the Service and close your account.
                  </p>
                </div>
              </section>

              {/* 10. Contact Us */}
              <section id="contact" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">10</span>
                  Contact Us
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our Data Protection Officer:
                  </p>
                  
                  <div className="bg-surface p-6 rounded-xl border border-border mt-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-white font-medium mb-3">Email</h4>
                        <p className="text-primary">privacy@motsepay.co.bw</p>
                        <p className="text-gray-400 text-sm mt-1">For privacy-specific inquiries</p>
                      </div>
                      <div>
                        <h4 className="text-white font-medium mb-3">General Inquiries</h4>
                        <p className="text-gray-300">support@motsepay.co.bw</p>
                        <p className="text-gray-400 text-sm mt-1">+267 123 4567</p>
                      </div>
                      <div>
                        <h4 className="text-white font-medium mb-3">Postal Address</h4>
                        <p className="text-gray-300">MotsePay (Pty) Ltd</p>
                        <p className="text-gray-300">Private Bag 00123</p>
                        <p className="text-gray-300">Gaborone, Botswana</p>
                      </div>
                      <div>
                        <h4 className="text-white font-medium mb-3">Physical Address</h4>
                        <p className="text-gray-300">Plot 54321, Government Enclave</p>
                        <p className="text-gray-300">Gaborone, Botswana</p>
                        <p className="text-gray-400 text-sm mt-1">By appointment only</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-5 bg-primary/5 border border-primary/20 rounded-lg">
                    <p className="text-white font-medium text-center">
                      We are committed to protecting your privacy and will respond to all legitimate requests within 30 days.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column - Table of Contents (Sticky) */}
            <div className="lg:w-1/3">
              <div className="lg:sticky lg:top-24 space-y-6">
                <div className="bg-surface rounded-xl border border-border p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Table of Contents
                  </h3>
                  <nav className="space-y-1">
                    {tableOfContents.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left
                          ${activeSection === item.id 
                            ? 'bg-white/10 font-medium' 
                            : 'text-gray-400 hover:bg-white/5 hover:text-white'
                          }`}
                      >
                        <span className="flex-1 text-sm">{item.title}</span>
                        {activeSection === item.id && (
                          <FiChevronRight className="text-white" size={16} />
                        )}
                      </button>
                    ))}
                  </nav>
                  
                  <div className="mt-6 pt-4 border-t border-border">
                    <div className="text-sm text-gray-400">
                      <p className="mb-2">Questions about your privacy?</p>
                      <Link to="/contact" className="text-primary hover:underline">
                        Contact DPO →
                      </Link>
                    </div>
                  </div>
                </div>
                
                <div className="bg-surface/50 rounded-xl border border-border p-5">
                  <p className="text-xs text-gray-400 leading-relaxed">
                    <span className="text-white font-medium">© {new Date().getFullYear()} MotsePay (Pty) Ltd</span>
                    <br />
                    Your privacy is our priority. We are registered with the Botswana Data Protection Authority.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-primary rounded-full shadow-lg flex items-center justify-center text-white hover:bg-primary/90 transition-all hover:scale-110 z-50"
          aria-label="Scroll to top"
        >
          <FiChevronUp size={24} />
        </button>
      )}

      <Footer />
    </div>
  );
}