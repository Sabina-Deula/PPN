// components/Footer.jsx
import React from 'react';
import { Icon } from '../utils/iconMapper';
import { Button } from './ui/button';
import { Input } from './ui/input';
import SocialLinks from './ui/SocialLinks';
import ContactInfo from './ui/ContactInfo';
import { 
  company, 
  map, 
  services, 
  stats,
  quickLinks 
} from '../data/appdata';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerData = {
    services: services.slice(0, 4),
    footerLinks: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Sitemap']
  };

  return (
      <footer style={{
      width: '100vw',
      marginLeft: 'calc(-50vw + 50%)',
      left: '50%',
      right: '50%',
      position: 'relative',
      background: 'transparent'
    }}>
      {/* Top Section */}
      <div className="backdrop-blur-md bg-white/10 border-t border-white/20 "  style={{ width: '100%' }}>
           <div className="py-12" style={{ paddingLeft: 0, paddingRight: 0 }}>
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 px-20">
          
          {/* Company Info */}
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-blue-500 to-lime-400 bg-clip-text text-transparent">
                {company.name}
              </h3>
              <p className="text-sm text-gray-300 mt-1 font-bold">{company.tagline}</p>
            </div>
            
            <p className="text-gray-300 text-sm">
              {company.description}
            </p>
            
            <SocialLinks />
            
            {/* Compact Contact Info */}
            <div className="pt-2">
              <div className="backdrop-blur-sm rounded-lg border border-blue-400/30 p-3">
                <h3 className="font-bold text-lime-400 text-sm mb-2">Get in Touch</h3>
                <ContactInfo compact={true} />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <SectionTitle>Quick Links</SectionTitle>
            <ul className="space-y-2">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="footer-link">
                    <Icon name={item.icon} className="h-3 w-3 mr-2 text-blue-400" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            
            {/* Map */}
            <div className="mt-6">
              <div className="rounded-lg overflow-hidden border border-white/10 p-2">
                <div className="flex items-center space-x-1 mb-1">
                  <Icon name="mapPin" className="h-4 w-5 text-blue-400" />
                  <h4 className="text-white text-sm">Location</h4>
                </div>
                <div className="h-25">
                  <iframe 
                    src={map.embedUrl}
                    className="w-full h-full border-0"
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Maps"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <SectionTitle>Our Services</SectionTitle>
            <div className="space-y-3">
              {footerData.services.map((service) => (
                <ServiceItem key={service.id} {...service} />
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <SectionTitle>Stay Updated</SectionTitle>
            
            <div className="mb-6">
              <p className="text-sm text-gray-300 mb-3">Subscribe to our newsletter</p>
              <div className="flex space-x-2">
                <Input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-white/20 border-white/30 text-white placeholder-gray-400 flex-1"
                />
                <Button className="bg-blue-500 hover:bg-blue-600 px-4">
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Contact Info */}
            <ContactInfo />
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <StatsSection stats={stats.slice(0, 4)} />

      {/* Copyright */}
      <div className="bg-transparent  py-2 border-t border-white/10 "    style={{ 
          width: '100%',
          paddingLeft: 0,
          paddingRight: 0 
        }}>
        <div className="w-full  px-4 ">
          <div className="flex flex-col md:flex-row justify-between items-center py-4">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-gray-400 text-sm px-12">
                © {currentYear} {company.name}. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1 px-12">
                {company.tagline} | Innovating IT & IoT Solutions
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 justify-center px-12">
              {footerData.footerLinks.map((link) => (
                <a key={link} href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
};

// Helper Components
const SectionTitle = ({ children }) => (
  <h4 className="text-lg font-semibold mb-4 border-l-4 border-blue-400 pl-3 text-white">
    {children}
  </h4>
);

const ServiceItem = ({ icon, title, description }) => (
  <div className="flex items-start space-x-3 group hover:bg-white/10 p-2 rounded-lg transition-colors backdrop-blur-sm">
    <div className="h-8 w-8 bg-white/20 rounded flex items-center justify-center flex-shrink-0 group-hover:bg-white/30">
      <Icon name={icon} className="h-4 w-4 text-blue-300" />
    </div>
    <div>
      <p className="font-medium text-white text-sm group-hover:text-blue-300">{title}</p>
      <p className="text-xs text-gray-400">{description}</p>
    </div>
  </div>
);

const StatsSection = ({ stats }) => (
  <div className="backdrop-blur-md border-y border-white/10 w-full" style={{ width: '100%' }}>
    <div className="w-full px-4">
      <div className="flex flex-col sm:flex-row">
        {stats.map((stat, index) => (
          <div 
            key={stat.id}
            className={`
              flex-1 text-center p-6
              ${index < 3 ? 'sm:border-r border-white/20' : ''}
              ${index > 0 ? 'border-t sm:border-t-0 border-white/20' : ''}
            `}
          >
            <div className="text-2xl sm:text-3xl font-bold text-lime-300 mb-2">{stat.value}</div>
            <div className="text-xs sm:text-sm text-gray-300">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// CSS for footer links
const footerLinkStyles = `
  .footer-link {
    display: flex;
    align-items: center;
    color: #CBD5E1;
    font-size: 0.875rem;
    padding: 0.25rem 0.5rem;
    border-radius: 0.5rem;
    transition: all 0.3s;
  }
  
  .footer-link:hover {
    color: white;
    padding-left: 0.5rem;
    background-color: rgba(255, 255, 255, 0.05);
  }
`;

// Add styles to document head
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = footerLinkStyles;
  document.head.appendChild(style);
}

export default Footer;