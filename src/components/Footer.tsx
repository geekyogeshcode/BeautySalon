import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-20">
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-purple-900/50 to-transparent"></div>
      
      <div className="relative backdrop-blur-lg bg-white/10 dark:bg-gray-900/20 border-t border-white/20 dark:border-gray-700/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center space-x-2 mb-6">
                <Sparkles className="h-8 w-8 text-primary-500" />
                <span className="text-2xl font-serif font-bold bg-gradient-to-r from-primary-600 to-gold-600 bg-clip-text text-transparent">
                  Serenity
                </span>
              </Link>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                Where beauty meets serenity. Experience luxury treatments in our tranquil sanctuary.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="p-2 bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm rounded-full hover:bg-white/30 dark:hover:bg-gray-800/30 transition-all duration-300">
                  <Facebook className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </a>
                <a href="#" className="p-2 bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm rounded-full hover:bg-white/30 dark:hover:bg-gray-800/30 transition-all duration-300">
                  <Instagram className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </a>
                <a href="#" className="p-2 bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm rounded-full hover:bg-white/30 dark:hover:bg-gray-800/30 transition-all duration-300">
                  <Twitter className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {[
                  { name: 'About Us', href: '/about' },
                  { name: 'Services', href: '/services' },
                  { name: 'Gallery', href: '/gallery' },
                  { name: 'Our Team', href: '/stylists' },
                  { name: 'Reviews', href: '/reviews' },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Popular Services
              </h3>
              <ul className="space-y-2">
                {[
                  'Hair Styling',
                  'Facial Treatments',
                  'Bridal Makeup',
                  'Nail Art',
                  'Body Massage',
                ].map((service) => (
                  <li key={service}>
                    <span className="text-gray-600 dark:text-gray-400">
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Contact Info
              </h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-primary-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400">
                    123 Beauty Lane, Wellness District, City 12345
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary-500 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400">
                    (555) 123-4567
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary-500 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400">
                    hello@serenitybeauty.com
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="h-5 w-5 text-primary-500 mt-0.5 flex-shrink-0" />
                  <div className="text-gray-600 dark:text-gray-400">
                    <div>Mon-Fri: 9:00 AM - 8:00 PM</div>
                    <div>Sat: 9:00 AM - 6:00 PM</div>
                    <div>Sun: 10:00 AM - 5:00 PM</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 dark:border-gray-700/20 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-gray-600 dark:text-gray-400 mb-4 md:mb-0">
                © 2024 Serenity Beauty Salon. All rights reserved.
              </div>
              <div className="flex space-x-6">
                <Link to="#" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300">
                  Privacy Policy
                </Link>
                <Link to="#" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;