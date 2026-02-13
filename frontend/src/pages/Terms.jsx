import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronRight, FiChevronUp } from 'react-icons/fi';
import Logo from "../components/Logo";
import Footer from "../components/Footer"

export default function Terms() {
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
      
      // Show scroll to top button after 400px
      setShowScrollTop(window.scrollY > 400);
      
      // Determine active section for table of contents
      const sections = [
        'introduction',
        'service',
        'your-use',
        'content-rights',
        'customer-support',
        'problems-disputes',
        'about-terms'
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
    { id: 'introduction', title: '1. Introduction'  },
    { id: 'service', title: '2. The MotsePay Service' },
    { id: 'your-use', title: '3. Your Use of the Service' },
    { id: 'content-rights', title: '4. Content & Intellectual Property'},
    { id: 'customer-support', title: '5. Customer Support'},
    { id: 'problems-disputes', title: '6. Problems & Disputes'},
    { id: 'about-terms', title: '7. About These Terms'},
  ];

  return (
    <div className=" bg-bg">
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
              <Link to="/" className="text-text-muted hover:text-white transition-colors">Terms</Link>
              <a href="/#features" className="text-text-muted hover:text-white transition-colors">Guidelines</a>
              <a href="/#how-it-works" className="text-text-muted hover:text-white transition-colors">Privacy</a>
              <Link to="/dashboard/home" className="text-text-muted hover:text-white transition-colors">Compliance</Link>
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
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3">Terms of Use</h1>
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
                    Please read these Terms of Use (these "<span className="text-white font-medium">Terms</span>") carefully as they govern your use of (which includes access to) MotsePay's personalized services for property rates payments and related financial services, including all of our websites and software applications that incorporate or link to these Terms (collectively, the "<span className="text-white font-medium">MotsePay Service</span>") and any payment data, property information, bills, receipts, or other material that is made available through the MotsePay Service (the "<span className="text-white font-medium">Content</span>").
                  </p>
                  <p>
                    Use of the MotsePay Service is subject to additional terms and conditions presented by MotsePay, which are hereby incorporated by reference into these Terms (collectively "<span className="text-white font-medium">Agreements</span>"). To learn more about how MotsePay collects, uses, shares and protects your personal data, please see the <Link to="/privacy" className="text-primary hover:underline font-medium">MotsePay Privacy Policy</Link>.
                  </p>
                  <p>
                    By signing up for, or otherwise using, the MotsePay Service, you agree to these Terms. If you do not agree to these Terms, then you must not use the MotsePay Service or access any Content.
                  </p>
                  
                  <div className="mt-6 p-5 bg-surface rounded-xl border border-border">
                    <h3 className="text-lg font-semibold text-white mb-3">Service Provider</h3>
                    <p className="text-gray-300">
                      These Terms are between you and <span className="text-white">MotsePay (Pty) Ltd</span>, Plot 54321, Government Enclave, Gaborone, Botswana.
                    </p>
                  </div>
                  
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold text-white mb-3">Age and eligibility requirements</h3>
                    <p className="mb-3">In order to use the MotsePay Service and access any Content, you need to:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Be <span className="text-white">18 years of age or older</span> (the age of majority in Botswana)</li>
                      <li>Be the registered owner, co-owner, or authorized occupant of a property in Gaborone or other participating municipalities</li>
                      <li>Have the power to enter a binding contract with us and not be barred from doing so under any applicable laws</li>
                      <li>Reside in Botswana where the Service is available</li>
                    </ul>
                    <p className="mt-3">
                      You also promise that any registration information that you submit to MotsePay is true, accurate, and complete, and you agree to keep it that way at all times.
                    </p>
                  </div>
                </div>
              </section>

              {/* 2. The MotsePay Service Provided by Us */}
              <section id="service" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">2</span>
                  The MotsePay Service
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <h3 className="text-lg font-semibold text-white mt-4">MotsePay Service Options</h3>
                  <p>
                    We provide the MotsePay Service to facilitate the payment of property rates and related municipal charges to the Gaborone City Council and other participating municipalities. The MotsePay Service is provided <span className="text-white">free-of-charge</span> to property owners and occupants. We may receive compensation from municipal partners for the processing and administration of payments, but this never increases the amount you pay for your property rates.
                  </p>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Third-Party Applications, Devices and Services</h3>
                  <p>
                    The MotsePay Service may be integrated with, or may otherwise interact with, third-party applications, websites, and services including banking partners, payment processors, and municipal government systems. Your use of such third-party applications and devices may be subject to additional terms, conditions and policies provided to you by the applicable third party.
                  </p>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Service Limitations and Modifications</h3>
                  <p>
                    We use reasonable care and skill to keep the MotsePay Service operational and to provide you with a secure, reliable payment experience. However, our service offerings and their availability may change from time to time and, subject to applicable laws, without liability to you.
                  </p>
                </div>
              </section>

              {/* 3. Your Use of the MotsePay Service */}
              <section id="your-use" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">3</span>
                  Your Use of the Service
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <h3 className="text-lg font-semibold text-white">Creating a MotsePay account</h3>
                  <p>
                    You must create a MotsePay account to use the MotsePay Service. This account must be in your name and you must be a resident of Botswana. Your username and password are for your personal use only and should be kept confidential. You understand that you are responsible for all use (including any unauthorized use) of your username and password.
                  </p>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Verification of Property Ownership</h3>
                  <p>
                    To use the MotsePay Service, you must verify that you are the registered owner, co-owner, or authorized occupant of the property(ies) for which you intend to make payments. This verification may require you to provide:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Your property assessment roll number</li>
                    <li>A copy of your title deed or lease agreement</li>
                    <li>Government-issued identification</li>
                    <li>Other documentation as reasonably requested</li>
                  </ul>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Payments and Transactions</h3>
                  <p>
                    When you initiate a payment through the MotsePay Service, you authorize MotsePay to transmit your payment instructions to our payment processing partners, debit your designated payment method, deliver your payment to the applicable municipal authority, and provide you with a receipt and record of your transaction.
                  </p>
                </div>
              </section>

              {/* 4. Content and Intellectual Property Rights */}
              <section id="content-rights" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">4</span>
                  Content & Intellectual Property
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <h3 className="text-lg font-semibold text-white">User Content</h3>
                  <p>
                    MotsePay users may post, upload, or otherwise contribute content to the MotsePay Service. You retain ownership of your User Content when you post it to the Service, but you grant MotsePay a license to use such Content to provide and improve the Service.
                  </p>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Property and Payment Data</h3>
                  <p>
                    Your property information, payment history, and transaction records constitute your confidential financial information. MotsePay will only use this information to provide the Service, comply with legal obligations, improve the Service, or in anonymized, aggregated form for analytical purposes. <span className="text-primary font-medium">We will never sell your personal financial information to third parties.</span>
                  </p>
                </div>
              </section>

              {/* 5. Customer Support */}
              <section id="customer-support" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">5</span>
                  Customer Support
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <div className="bg-surface p-6 rounded-xl border border-border">
                    <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-400 text-sm">Email</p>
                        <p className="text-white font-medium">support@motsepay.co.bw</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Phone</p>
                        <p className="text-white font-medium">+267 123 4567</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Hours</p>
                        <p className="text-white font-medium">Mon-Fri, 08:00-17:00 CAT</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Physical Address</p>
                        <p className="text-white font-medium">Plot 54321, Government Enclave</p>
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Complaints Procedure</h3>
                  <p>
                    If you are dissatisfied with any aspect of the MotsePay Service, please contact our Customer Support team. If you are not satisfied with the initial response, you may request escalation to a Complaints Manager. External dispute resolution is available through the Botswana Competition and Consumer Authority, the Office of the Ombudsman, or the courts of Botswana.
                  </p>
                </div>
              </section>

              {/* 6. Problems and Disputes */}
              <section id="problems-disputes" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">6</span>
                  Problems & Disputes
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <h3 className="text-lg font-semibold text-white">Suspending and terminating the Service</h3>
                  <p>
                    MotsePay may terminate these Terms or suspend your access to the MotsePay Service if we believe you have breached any of these Terms, if we are required to do so by applicable law, if we stop providing the Service, or if we suspect fraudulent or illegal activity associated with your account.
                  </p>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Limitation of Liability</h3>
                  <p>
                    In no event will MotsePay be liable for any indirect, special, incidental, punitive, exemplary, or consequential damages, or any loss of use, data, business, or profits. Our aggregate liability shall not exceed the total amount of fees paid by you to MotsePay during the twelve months prior to the first claim, or BWP 1,000.00, whichever is greater.
                  </p>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Governing Law and Venue</h3>
                  <p>
                    These Terms are governed by the laws of the Republic of Botswana. You and MotsePay agree that the courts of Botswana shall have exclusive jurisdiction to resolve any dispute arising in connection with these Terms.
                  </p>
                </div>
              </section>

              {/* 7. About these Terms */}
              <section id="about-terms" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">7</span>
                  About These Terms
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <h3 className="text-lg font-semibold text-white">Changes to Terms</h3>
                  <p>
                    We may make changes to these Terms from time to time by notifying you of such changes by any reasonable means, including posting a revised Agreement on the MotsePay Service, sending an email to the address associated with your account, or displaying an in-service notification. For material changes, we will provide at least 30 days' advance notice.
                  </p>
                  
                  <h3 className="text-lg font-semibold text-white mt-6">Entire Agreement</h3>
                  <p>
                    These Terms constitute all the terms and conditions agreed upon between you and MotsePay and supersede any prior agreements in relation to the subject matter of these Terms.
                  </p>
                </div>
              </section>

              {/* Acceptance */}
              <div className="mt-12 p-6 bg-primary/5 border border-primary/20 rounded-xl">
                <p className="text-white font-medium text-center">
                  By creating a MotsePay account, you acknowledge that you have read, understood, and agree to be bound by these Terms of Use.
                </p>
              </div>
            </div>

            {/* Right Column - Table of Contents (Sticky) */}
            <div className="lg:w-1/3">
              <div className="lg:sticky lg:top-24 space-y-6">
                <div className="bg-surface rounded-xl border border-border p-6">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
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
                        <span className="text-sm">{item.icon}</span>
                        <span className="flex-1 text-sm">{item.title}</span>
                        {activeSection === item.id && (
                          <FiChevronRight className="text-white" size={16} />
                        )}
                      </button>
                    ))}
                  </nav>
                  
                  <div className="mt-6 pt-4 border-t border-border">
                    <div className="text-sm text-gray-400">
                      <p className="mb-2">Questions about our Terms?</p>
                      <Link to="/contact" className="text-primary hover:underline">
                        Contact Legal Team →
                      </Link>
                    </div>
                  </div>
                </div>
                
                <div className="bg-surface/50 rounded-xl border border-border p-5">
                  <p className="text-xs text-gray-400 leading-relaxed">
                    <span className="text-white font-medium">© {new Date().getFullYear()} MotsePay (Pty) Ltd</span>
                    <br />
                    All rights reserved. MotsePay is a registered trademark in Botswana.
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

      <Footer/>
    </div>
  );
}