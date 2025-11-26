import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faFacebookF, 
  faTwitter, 
  faInstagram, 
  faLinkedinIn 
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Logo & About */}
        <div>
          <h1 className="text-2xl font-extrabold text-yellow-400 mb-2">🎮 ClashHub</h1>
          <p className="text-gray-400 text-sm">
            ClashHub is your ultimate destination to explore, play, and enjoy the latest games online.
          </p>

          {/* Social Icons */}
          <div className="flex space-x-3 mt-4">
            <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-yellow-400 transition text-white">
              <FontAwesomeIcon icon={faFacebookF} />
            </a>
            <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-yellow-400 transition text-white">
              <FontAwesomeIcon icon={faTwitter} />
            </a>
            <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-yellow-400 transition text-white">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-yellow-400 transition text-white">
              <FontAwesomeIcon icon={faLinkedinIn} />
            </a>
          </div>
        </div>

        {/* Footer Menu 1 */}
        <div>
          <h2 className="text-yellow-400 font-semibold mb-2">Menu</h2>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
            <li><Link to="/all-games" className="hover:text-yellow-400">All Games</Link></li>
            <li><Link to="/about" className="hover:text-yellow-400">About</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400">Contact</Link></li>
            <li><Link to="/faq" className="hover:text-yellow-400">FAQ</Link></li>
          </ul>
        </div>

        {/* Footer Menu 2 */}
        <div>
          <h2 className="text-yellow-400 font-semibold mb-2">Support</h2>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><Link to="/help" className="hover:text-yellow-400">Help Center</Link></li>
            <li><Link to="/privacy" className="hover:text-yellow-400">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-yellow-400">Terms & Conditions</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400">Contact Us</Link></li>
          </ul>
        </div>

        {/* Footer Menu 3 */}
        <div>
          <h2 className="text-yellow-400 font-semibold mb-2">Company</h2>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><Link to="/about" className="hover:text-yellow-400">About Us</Link></li>
            <li><Link to="/careers" className="hover:text-yellow-400">Careers</Link></li>
            <li><Link to="/blog" className="hover:text-yellow-400">Blog</Link></li>
            <li><Link to="/press" className="hover:text-yellow-400">Press</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
        &copy; 2025 ClashHub. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
