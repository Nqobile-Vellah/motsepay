import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiCreditCard, FiBarChart2, FiCheck, FiHome, FiBell, FiCalendar, FiArrowUpRight  } from 'react-icons/fi';
import Logo from "../components/Logo";
import PrimaryButton from "../components/PrimaryButton";
import InputField from "../components/InputField";
import Footer from '../components/Footer';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignup = (e) => {
    e.preventDefault();
    console.log('Signing up with:', { email, password });
    // Add actual signup logic here
  };

  return (
    <div className="min-h-screen bg-bg text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-surface/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Logo className="w-10 h-10" />
              <span className="text-2xl font-bold">MotsePay</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="hover:text-primary transition-colors">About</a>
              <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
              <a href="#stats" className="hover:text-primary transition-colors">Features</a>
              <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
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
            <div 
              className="md:hidden mt-4 pb-4 space-y-4"
            >
              <a href="#features" className="block hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>About</a>
              <a href="#how-it-works" className="block hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>How it Works</a>
              <a href="#stats" className="block hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>Features</a>
              <a href="#contact" className="block hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>Contact</a>
              <div className="pt-4 space-y-3">
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                  <PrimaryButton variant="outline" className="w-full">
                    Log In
                  </PrimaryButton>
                </Link>
                <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
                  <PrimaryButton className="w-full">
                    Sign Up
                  </PrimaryButton>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center px-4 md:px-8 overflow-hidden pt-20 bg-bg">
        {/* Background Parallax */}
        <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-purple-500/5"></div>
        <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-purple-500/5 rounded-full blur-3xl"></div>

        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left aligned content */}
            <div 
              className="text-left"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Simplify Your <span className="text-primary">Property Rates</span> Payments
              </h1>
              <p className="text-xl text-gray-300 mb-8 max-w-lg">
                Join thousands of Gaborone homeowners who trust MotsePay to manage their property rates with ease.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/signup">
                <button className="px-6 py-3 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors font-medium">
                  Learn More 
                  < FiArrowUpRight className="inline-block ml-2" />

                 </button>
              </Link>
                <a href="#how-it-works">
                  <button className="px-6 py-3 rounded-full border border-border hover:bg-white/5 transition-colors font-medium">
                    See How It Works
                  </button>
                </a>
              </div>
            </div>

            {/* Right side dashboard preview */}
            <div 
              className="relative"
            >
              <div className="relative bg-surface rounded-2xl p-8 border border-border shadow-2xl">
                <div className="absolute -top-3 -right-3 w-6 h-6 bg-green-500 rounded-full"></div>
                <div className="mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <FiHome className="text-primary" />
                  </div>
                  <div>
                    <div className="text-white font-medium">Property Dashboard</div>
                    <div className="text-gray-400 text-sm">Live Preview</div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FiCalendar className="text-gray-400" />
                      <span className="text-gray-400">Next Payment</span>
                    </div>
                    <div className="text-green-500 font-bold">01 Sep 2026</div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FiCreditCard className="text-gray-400" />
                      <span className="text-gray-400">Amount Due</span>
                    </div>
                    <div className="text-white font-bold">P 2,800.00</div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FiBell className="text-gray-400" />
                      <span className="text-gray-400">Reminders</span>
                    </div>
                    <div className="text-primary font-bold">3 Active</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

{/* Feature 1 - Left content, right visual */}
<section className="py-20 bg-bg">
  <div className="container mx-auto px-4 md:px-8">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      {/* Left side content */}
      <div className="text-left">
        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
          <FiCreditCard className="text-primary text-2xl" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Pay Your Rates in <span className="text-primary">Minutes</span>, Not Hours
        </h2>
        <p className="text-gray-400 text-lg mb-8">
          Skip the queues and paperwork. MotsePay lets you pay all your municipal rates from one simple dashboard.
        </p>
        
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-3">
            <FiCheck className="text-green-500" />
            <span className="text-gray-300">Multiple payment options (bank transfer, mobile money, card)</span>
          </div>
          <div className="flex items-center gap-3">
            <FiCheck className="text-green-500" />
            <span className="text-gray-300">Instant payment confirmation</span>
          </div>
          <div className="flex items-center gap-3">
            <FiCheck className="text-green-500" />
            <span className="text-gray-300">Save payment methods for faster checkout</span>
          </div>
        </div>
      </div>

      {/* Right side visual */}
      <div className="relative">
        <div className="bg-surface rounded-2xl p-6 border border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <FiCreditCard className="text-primary" />
            </div>
            <div>
              <div className="text-white font-medium">Quick Payment</div>
              <div className="text-gray-400 text-sm">Example Flow</div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                <span className="text-green-500 text-sm">1</span>
              </div>
              <span className="text-gray-300">Select Property</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg ml-6">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                <span className="text-green-500 text-sm">2</span>
              </div>
              <span className="text-gray-300">Choose Amount</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg ml-12">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                <span className="text-green-500 text-sm">3</span>
              </div>
              <span className="text-gray-300">Confirm Payment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* Feature 2 - Right content, left visual (alternating) */}
<section className="py-20 ">
  <div className="container mx-auto px-4 md:px-8">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      {/* Left side visual */}
      <div className="relative lg:order-1 order-2">
        <div className="bg-surface rounded-2xl p-6 border border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <FiBell className="text-primary" />
            </div>
            <div>
              <div className="text-white font-medium">Smart Reminders</div>
              <div className="text-gray-400 text-sm">Never Miss a Payment</div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-lg">
              <div className="text-white font-medium mb-1">Payment Due Soon</div>
              <div className="text-gray-400 text-sm">Tlokweng, Gaborone - P 2,800.00</div>
              <div className="text-yellow-500 text-xs mt-1">3 days remaining</div>
            </div>
            <div className="p-4 bg-white/5 rounded-lg">
              <div className="text-white font-medium mb-1">Payment Confirmed</div>
              <div className="text-gray-400 text-sm">Phakalane, Gaborone - P 3,500.00</div>
              <div className="text-green-500 text-xs mt-1">Paid on 04 Feb 2026</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side content */}
      <div className="text-left lg:order-2 order-1">
        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
          <FiBell className="text-primary text-2xl" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Never Miss a Payment with <span className="text-primary">Smart Reminders</span>
        </h2>
        <p className="text-gray-400 text-lg mb-8">
          Our intelligent reminder system keeps you informed so you can avoid late payment penalties and keep your record clean.
        </p>
        
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-3">
            <FiCheck className="text-green-500" />
            <span className="text-gray-300">Customizable reminder schedules</span>
          </div>
          <div className="flex items-center gap-3">
            <FiCheck className="text-green-500" />
            <span className="text-gray-300">Email, SMS, and in-app notifications</span>
          </div>
          <div className="flex items-center gap-3">
            <FiCheck className="text-green-500" />
            <span className="text-gray-300">Early warnings for upcoming payments</span>
          </div>
          <div className="flex items-center gap-3">
            <FiCheck className="text-green-500" />
            <span className="text-gray-300">Payment history and streak tracking</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* Features Section */}
<section id="features" className="py-20">
  <div className="container mx-auto px-4 md:px-8">
    <div 
      className="text-center mb-16"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Everything You Need in <span className="text-primary">One Platform</span>
      </h2>
      <p className="text-gray-400 text-lg max-w-2xl mx-auto">
        Designed specifically for Gaborone homeowners to make rates payments simple and stress-free.
      </p>
    </div>

    <div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      <div className="relative group">
        <div className="absolute inset-0 bg-linear-to-r from-primary/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="relative bg-surface rounded-2xl p-8 border border-border group-hover:border-primary/30 transition-all duration-300">
          <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <FiCreditCard className="text-primary text-2xl" />
          </div>
          <h3 className="text-xl font-semibold mb-4">One-Click Payments</h3>
          <p className="text-gray-400 mb-6">Pay your rates in seconds with our secure payment system</p>
          <div className="flex items-center text-primary text-sm font-medium">
          </div>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute inset-0 bg-linear-to-r from-primary/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="relative bg-surface rounded-2xl p-8 border border-border group-hover:border-primary/30 transition-all duration-300">
          <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <FiBarChart2 className="text-primary text-2xl" />
          </div>
          <h3 className="text-xl font-semibold mb-4">Smart Analytics</h3>
          <p className="text-gray-400 mb-6">Track spending patterns and get insights on your payments</p>
          <div className="flex items-center text-primary text-sm font-medium">          </div>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute inset-0 bg-linear-to-r from-primary/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="relative bg-surface rounded-2xl p-8 border border-border group-hover:border-primary/30 transition-all duration-300">
          <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <FiBell className="text-primary text-2xl" />
          </div>
          <h3 className="text-xl font-semibold mb-4">Smart Reminders</h3>
          <p className="text-gray-400 mb-6">Never miss a payment with our intelligent reminder system</p>
          <div className="flex items-center text-primary text-sm font-medium">
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* How It Works - Redesigned */}
      <section id="how-it-works" className="py-20 ">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side visual */}
            <div 
              className="relative"
            >
              <div className="relative">
                {/* Floating cards effect */}
                <div className="absolute -top-6 -left-6 w-64 h-64 bg-primary/5 rounded-3xl blur-xl"></div>
                <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-purple-500/5 rounded-3xl blur-xl"></div>
                
                <div className="relative space-y-6">
                  <div className="bg-bg rounded-2xl p-6 border border-border">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-primary font-bold text-xl">1</span>
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Sign Up</h4>
                        <p className="text-gray-400 text-sm">Create your account</p>
                      </div>
                    </div>
                    <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-1/4"></div>
                    </div>
                  </div>

                  <div className="bg-bg rounded-2xl p-6 border border-border ml-8">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-primary font-bold text-xl">2</span>
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Add Properties</h4>
                        <p className="text-gray-400 text-sm">Link your accounts</p>
                      </div>
                    </div>
                    <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-1/2"></div>
                    </div>
                  </div>

                  <div className="bg-bg rounded-2xl p-6 border border-border">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-primary font-bold text-xl">3</span>
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Start Managing</h4>
                        <p className="text-gray-400 text-sm">Pay & track effortlessly</p>
                      </div>
                    </div>
                    <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side content */}
            <div 
              className="text-left"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Simple <span className="text-primary">3-Step</span> Process
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Get started with MotsePay in just three easy steps and transform how you manage your property rates.
              </p>
              
              <div className="space-y-8">
                {[
                  {
                    step: "01",
                    title: "Quick Registration",
                    description: "Sign up with your email or phone number for free."
                  },
                  {
                    step: "02",
                    title: "Property Setup",
                    description: "Add your properties and link municipal accounts in minutes."
                  },
                  {
                    step: "03",
                    title: "Start Managing",
                    description: "Make payments, set reminders, and track your history with ease."
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-6">
                    <div className="shrink-0">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-bold text-2xl">{item.step}</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-xl mb-2">{item.title}</h4>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sign Up Form Section */}
      <section className="py-20 bg-bg">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side content */}
            <div 
              className="text-left"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Start Managing Your Rates <span className="text-primary">Today</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Join thousands of homeowners who have simplified their municipal payments with MotsePay.
              </p>
              <div className="space-y-4">
                {[
                  "No more late payment penalties",
                  "Real-time payment tracking",
                  "Multiple property management",
                  "Secure payment processing",
                  "24/7 customer support"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <FiCheck className="text-green-500" />
                    <span className="text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side signup form */}
            <div 
              className="bg-surface rounded-2xl p-8 border border-border shadow-xl"
            >
              <h3 className="text-2xl font-bold ">Create Your Account</h3>
              <p className="text-gray-400 mb-6">Get started with MotsePay</p>
              
              <form onSubmit={handleSignup} className="space-y-6">
                <InputField
                  label="Email Address"
                  type="email"
                  placeholder="example@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                
                <InputField
                  label="Password"
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                
                <PrimaryButton 
                  type="submit" 
                  className="w-full py-3 text-lg"
                >
                  Continue
                </PrimaryButton>
                
                <div className="text-center text-gray-400 text-sm">
                  By signing up, you agree to our{' '}
                  <Link to="/terms" className="text-primary hover:underline">Terms</Link> and{' '}
                  <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                </div>
                
                <div className="text-center pt-4 border-t border-border">
                  <p className="text-gray-400">
                    Already have an account?{' '}
                    <Link to="/login" className="text-primary hover:underline font-medium">
                      Log In
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}