import { Link } from 'react-router-dom';
import { Zap, Github, Twitter, Mail, Shield } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Platform',
      links: [
        { name: 'Features', href: '/features' },
        { name: 'Pricing', href: '/pricing' },
        { name: 'Research', href: '/research' },
        { name: 'About', href: '/about' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Help Center', href: '/help' },
        { name: 'Contact Us', href: '/contact' },
        { name: 'Documentation', href: '/docs' },
        { name: 'Status', href: '/status' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Cookie Policy', href: '/cookies' },
        { name: 'Disclaimer', href: '/disclaimer' }
      ]
    },
    {
      title: 'Connect',
      links: [
        { name: 'Twitter', href: '#', external: true },
        { name: 'GitHub', href: '#', external: true },
        { name: 'Email', href: 'mailto:support@patternsight.app', external: true },
        { name: 'Blog', href: '/blog' }
      ]
    }
  ];

  const stats = [
    { value: "18-20%", label: "Pattern Recognition", sublabel: "vs 0.007% random" },
    { value: "127K+", label: "Active Analyses" },
    { value: "150+", label: "Academic Citations" },
    { value: "2.4TB", label: "Data Processed" }
  ];

  return (
    <footer className="bg-black/40 backdrop-blur-sm border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-12 pb-12 border-b border-white/10">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-2xl font-bold text-orange-400">{stat.value}</div>
              <div className="text-sm text-gray-300">{stat.label}</div>
              {stat.sublabel && (
                <div className="text-xs text-gray-400">{stat.sublabel}</div>
              )}
            </div>
          ))}
        </div>

        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">PatternSight</span>
              <span className="text-xs bg-orange-500/20 text-orange-300 px-2 py-1 rounded-full">v4.0</span>
            </Link>
            <p className="text-gray-300 text-sm mb-4 max-w-md">
              Advanced lottery pattern analysis platform built on academic research. 
              Explore mathematical patterns for educational and entertainment purposes.
            </p>
            <div className="bg-yellow-600/10 border border-yellow-500/30 rounded-lg p-3">
              <div className="flex items-center mb-2">
                <Shield className="w-4 h-4 text-yellow-400 mr-2" />
                <span className="text-yellow-400 font-bold text-sm">Educational Purpose</span>
              </div>
              <p className="text-yellow-100 text-xs">
                For entertainment and educational analysis only. 
                No guarantees on lottery outcomes.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-white font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    {link.external ? (
                      <a
                        href={link.href}
                        className="text-gray-300 hover:text-white text-sm transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        className="text-gray-300 hover:text-white text-sm transition-colors"
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} PatternSight. All rights reserved.
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="mailto:support@patternsight.app"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

