import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import Logo from "../components/Logo";

export default function Footer() {
  return (
    <footer className="mt-auto pt-12 pb-8 pl-4 md:pl-8 border-t border-border bg-surface">
      <div className="container mx-auto px-4 md:px-8">
        {/* Main Footer Content - 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Column 1: Logo */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Logo className="w-10 h-10" />
              <span className="text-2xl font-bold">MotsePay</span>
            </div>
            <p className="text-text-muted text-sm max-w-xs">
              Simplifying property rates payments for Gaborone homeowners.
            </p>
          </div>

          {/* Column 2: About Links */}
          <div>
            <h3 className="text-white font-medium mb-4">Company</h3>
            <ul className="space-y-2 text-text-muted">
              <li><a href="/about" className="hover:text-white transition-colors">About MotsePay</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Investors</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h3 className="text-white font-medium mb-4">Legal</h3>
            <ul className="space-y-2 text-text-muted">
              <li><a href="/terms" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="/security" className="hover:text-white transition-colors">Security</a></li>
              <li><a href="/cookies" className="hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h3 className="text-white font-medium mb-4">Connect With Us</h3>
            <div className="flex gap-4 mb-6">
              <a 
                href="https://www.facebook.com/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-white transition-all p-3 rounded-full hover:bg-white/10 border border-border hover:border-white/20"
              >
                <FaFacebookF size={20} />
              </a>
              <a 
                href="https://www.x.com/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-white transition-all p-3 rounded-full hover:bg-white/10 border border-border hover:border-white/20"
              >
                <FaXTwitter size={20} />
              </a>
              <a 
                href="https://www.instagram.com/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-white transition-all p-3 rounded-full hover:bg-white/10 border border-border hover:border-white/20"
              >
                <FaInstagram size={20} />
              </a>
            </div>
            
            <div className="text-text-muted text-sm">
              <a href="mailto:support@motsepay.co.bw" className="mb-1 hover:underline hover:text-white transition-colors block">
                support@motsepay.co.bw
              </a>
              <p>+267 123 4567</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-text-muted text-sm">
              &copy; {new Date().getFullYear()} MotsePay. 
            </div>
          </div>
          <div className="text-center mt-6 text-text-muted text-xs">
            <p>MotsePay is a registered trademark. All property data is protected and encrypted.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}