import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiTarget, 
  FiHeart, 
  FiUsers, 
  FiTrendingUp, 
  FiShield, 
  FiAward,
  FiMapPin,
  FiCalendar,
  FiCheckCircle,
  FiArrowUpRight,
  FiStar,
  FiGlobe,
  FiBriefcase,
  FiClock,
  FiSmile,
  FiZap
} from 'react-icons/fi';
import Logo from "../components/Logo";
import Footer from '../components/Footer';
import PrimaryButton from '../components/PrimaryButton';

export default function About() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Team members
  const teamMembers = [
    {
      name: "Keitumetse Molapisi",
      role: "Founder & CEO",
      bio: "Former Gaborone City Council finance officer with 15+ years in municipal revenue collection.",
      image: "K"
    },
    {
      name: "Lerato Moeng",
      role: "Chief Technology Officer",
      bio: "Ex-Stanbic Bank tech lead, specialist in secure payment systems and fintech architecture.",
      image: "L"
    },
    {
      name: "Thabo Ndlovu",
      role: "Head of Partnerships",
      bio: "Former Ministry of Lands and Housing policy advisor, driving municipal integrations.",
      image: "T"
    },
    {
      name: "Goitseone Ramafifi",
      role: "Product & Design",
      bio: "Award-winning UX designer focused on making financial services accessible to all Batswana.",
      image: "G"
    }
  ];

  // Values
  const values = [
    {
      icon: <FiShield className="text-primary text-2xl" />,
      title: "Trust First",
      description: "We handle your financial data with the highest security standards. Zero shortcuts."
    },
    {
      icon: <FiHeart className="text-primary text-2xl" />,
      title: "Community First",
      description: "Built for Gaborone, by Batswana. Every feature serves our local community."
    },
    {
      icon: <FiTarget className="text-primary text-2xl" />,
      title: "Radical Simplicity",
      description: "If it's not simple, it's not ready. We remove friction, never add it."
    },
    {
      icon: <FiTrendingUp className="text-primary text-2xl" />,
      title: "Continuous Progress",
      description: "We ship improvements weekly. Today's MotsePay is better than yesterday's."
    }
  ];

  // Milestones
  const milestones = [
    {
      year: "2024",
      title: "The Idea",
      description: "Founder Keitumetse saw homeowners queuing for hours to pay rates. The problem was undeniable."
    },
    {
      year: "2025",
      title: "First Prototype",
      description: "Built in 8 weeks with a team of 3. Tested with 50 homeowners in Phase 1."
    },
    {
      year: "2026",
      title: "Public Launch",
      description: "Official partnership with Gaborone City Council. 1,000+ users in first month."
    },
    {
      year: "2027",
      title: "Expansion",
      description: "Now serving 5 municipalities across Botswana. 10,000+ properties managed.",
      future: true
    }
  ];

  // Why Choose Us - REPLACED STATS WITH THIS
  const whyChooseUs = [
    {
      icon: <FiClock className="text-3xl" />,
      title: "Save Hours, Not Minutes",
      description: "Skip queues that used to take 2-3 hours. Most payments are completed in under 60 seconds."
    },
    {
      icon: <FiSmile className="text-3xl" />,
      title: "No More Paperwork",
      description: "Digital receipts, automated records, and instant confirmations. Your entire payment history in one place."
    },
    {
      icon: <FiZap className="text-3xl" />,
      title: "Reminders That Work",
      description: "Never miss a deadline. We alert you before payments are due—not after."
    },
    {
      icon: <FiHeart className="text-3xl" />,
      title: "Built for Botswana",
      description: "Every feature is designed with Gaborone homeowners in mind. No generic solutions here."
    }
  ];

  return (
    <div className="bg-bg text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-surface/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <Logo className="w-10 h-10" />
              <span className="text-2xl font-bold">MotsePay</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-text-muted hover:text-white transition-colors">Home</Link>
              <Link to="/about" className="text-white font-medium border-b-2 border-primary">About</Link>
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
              <Link to="/about" className="block text-primary font-medium py-2" onClick={() => setMobileMenuOpen(false)}>About</Link>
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

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 md:px-8 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-purple-500/10"></div>
        <div className="absolute top-40 left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse animation-delay-200"></div>
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/30 mb-8">
              <FiStar className="text-primary" size={16} />
              <span className="text-primary text-sm font-medium">Proudly Botswana</span>
            </div>
            
            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Simplifying Property Rates for{' '}
              <span className="text-primary relative">
                Every Motswana
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-primary/30 rounded-full"></span>
              </span>
            </h1>
            
            {/* Description */}
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              We started MotsePay because waiting in line for hours to pay property rates 
              shouldn't be normal. Today, we're helping thousands of Gaborone homeowners 
              pay in seconds, not hours.
            </p>

            {/* CTA Buttons */}
            <div className="flex items-center justify-center gap-4">
              <Link to="/signup">
                <button className="px-5 py-2.5 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors font-medium">
                  Join MotsePay
                </button>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us Section - REPLACED STATS */}
      <section className="py-12 px-4 md:px-8">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/30 mb-4">
              <span className="text-primary text-sm font-medium">Why MotsePay?</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Problem Was the <span className="text-primary">Queue</span>.
              <br />The Solution Is <span className="text-primary">Simple</span>.
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <div 
                key={index}
                className="group relative bg-surface/50 backdrop-blur-sm rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-linear-to-r from-primary/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 text-primary">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="story" className="py-20 px-4 md:px-8">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left side - Story content */}
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/30 mb-6">
                <FiHeart className="text-primary" size={16} />
                <span className="text-primary text-sm font-medium">Our Story</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                From a <span className="text-primary">Queue in Gaborone</span> to a Movement
              </h2>
              
              <div className="space-y-4 text-gray-300 leading-relaxed mb-8">
                <p>
                  In 2024, our founder Keitumetse watched elderly homeowners wait 3+ hours in the sun 
                  just to pay their property rates. Some had brought chairs. Others had given up and gone home.
                </p>
                <p>
                  <span className="text-white font-medium">"There has to be a better way,"</span> she thought. 
                  That moment became MotsePay.
                </p>
                <p>
                  We spent 2025 building, testing, and refining with 50 pilot users in Phase 1. Every 
                  piece of feedback shaped the product. In 2026, we launched officially with the 
                  Gaborone City Council—and homeowners finally had an alternative to the queues.
                </p>
                <p>
                  Today, we're serving thousands of properties across Botswana. But our mission remains 
                  the same: <span className="text-white font-medium">make paying rates as simple as sending a text message.</span>
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {teamMembers.slice(0, 3).map((member, i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-primary/20 border-2 border-surface flex items-center justify-center">
                      <span className="text-primary font-bold text-sm">{member.image}</span>
                    </div>
                  ))}
                </div>
                <p className="text-gray-400 text-sm">
                  <span className="text-white font-medium">4 dedicated founders</span> + you
                </p>
              </div>
            </div>
            
            {/* Right side - Timeline visual */}
            <div className="order-1 lg:order-2 relative">
              <div className="absolute -inset-4 bg-linear-to-r from-primary/20 to-purple-500/20 rounded-3xl blur-2xl opacity-50"></div>
              <div className="relative bg-surface rounded-2xl p-8 border border-border">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <FiCalendar className="text-primary" />
                  Our Journey
                </h3>
                
                <div className="space-y-6">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="relative pl-8 pb-6 border-l-2 border-border last:border-0 last:pb-0">
                      <div className={`absolute left-2.25 top-0 w-4 h-4 rounded-full ${milestone.future ? 'bg-primary/30 border-2 border-primary/60' : 'bg-primary'} flex items-center justify-center`}>
                        {milestone.future && <span className="w-2 h-2 bg-primary rounded-full"></span>}
                      </div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className={`text-sm font-bold ${milestone.future ? 'text-primary/70' : 'text-primary'}`}>{milestone.year}</span>
                        {milestone.future && (
                          <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">Coming Soon</span>
                        )}
                      </div>
                      <h4 className="text-white font-semibold mb-1">{milestone.title}</h4>
                      <p className="text-gray-400 text-sm">{milestone.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="container mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/30 mb-4">
              <FiAward className="text-primary" size={16} />
              <span className="text-primary text-sm font-medium">Our Values</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Built on <span className="text-primary">Trust</span>, Driven by{' '}
              <span className="text-primary">Purpose</span>
            </h2>
            <p className="text-gray-400 text-lg">
              These four principles guide every decision we make—from product design to customer support.
            </p>
          </div>
          
          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="group relative bg-surface rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-linear-to-r from-primary/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="container mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/30 mb-4">
              <FiUsers className="text-primary" size={16} />
              <span className="text-primary text-sm font-medium">Our Team</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              People Who <span className="text-primary">Care</span> About Your Experience
            </h2>
            <p className="text-gray-400 text-lg">
              We're a small team of builders, designers, and problem-solvers—all based in Botswana.
            </p>
          </div>
          
          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="group relative bg-surface rounded-2xl p-6 border border-border hover:border-primary/30 transition-all duration-300"
              >
                <div className="absolute -inset-px bg-linear-to-r from-primary/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500"></div>
                <div className="relative">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-linear-to-br from-primary/30 to-purple-500/30 flex items-center justify-center border-2 border-primary/50 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl font-bold text-white">{member.image}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white text-center mb-1">{member.name}</h3>
                  <p className="text-primary text-sm text-center mb-3">{member.role}</p>
                  <p className="text-gray-400 text-sm text-center leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

     
      {/* CTA Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="container mx-auto">
          <div className="relative bg-linear-to-br from-primary/20 via-surface to-purple-500/20 rounded-3xl p-12 md:p-16 overflow-hidden">
            {/* Background Blur */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Skip the Queue?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Join thousands of homeowners who've already simplified their property rates payments.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/signup">
                  <button className="px-8 py-4 rounded-full bg-primary text-white hover:bg-primary/90 transition-all hover:scale-105 font-medium flex items-center gap-2 mx-auto sm:mx-0">
                    Create Your Free Account
                    <FiArrowUpRight size={20} />
                  </button>
                </Link>
                <Link to="/contact">
                  <button className="px-8 py-4 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors font-medium">
                    Contact Our Team
                  </button>
                </Link>
              </div>
              <p className="text-gray-400 text-sm mt-6">
                No credit card required • Free for homeowners • 24/7 support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}