// components/ui/ContactInfo.jsx
import React from 'react';
import { Icon } from '../../utils/iconMapper';
import { company, getFullWhatsappUrl } from '../../data/appdata';

const ContactInfo = ({ compact = false, showButton = true }) => {
  const ContactItem = ({ href, icon, text, isLink = false }) => {
    const content = (
      <>
        <Icon name={icon} className={`${compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} text-blue-400`} />
        <span className={`${compact ? 'text-xs' : 'text-sm'} text-gray-300 group-hover:text-white truncate`}>
          {text}
        </span>
      </>
    );

    const className = `flex items-center space-x-${compact ? '2' : '3'} group hover:bg-white/${compact ? '5' : '10'} p-${compact ? '1.5' : '2'} rounded transition-colors backdrop-blur-sm`;

    if (href) {
      return (
        <a 
          href={href} 
          className={`${className} no-underline`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      );
    }

    return <div className={className}>{content}</div>;
  };

  return (
    <div className={`${compact ? 'space-y-1.5' : 'space-y-3'}`}>
      <ContactItem 
        href={`tel:${company.phoneRaw}`}
        icon="phone"
        text={company.phone}
        isLink
      />
      
      <ContactItem 
        href={`mailto:${company.email}`}
        icon="mail"
        text={company.email}
        isLink
      />
      
      <ContactItem 
        icon="clock"
        text={company.hours}
      />
      
      <ContactItem 
        icon="mapPin"
        text={company.address}
      />

      {showButton && (
        <button 
          onClick={() => window.open(getFullWhatsappUrl(), '_blank')}
          className="w-full mt-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-xs font-medium py-1.5 px-3 rounded-lg transition-all duration-300 flex items-center justify-center space-x-1 hover:scale-[1.02]"
        >
          <Icon name="send" className="h-3 w-3" />
          <span>Send Message</span>
        </button>
      )}
    </div>
  );
};

export default ContactInfo;