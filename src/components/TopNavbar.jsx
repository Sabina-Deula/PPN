import { useState, useEffect, useRef } from 'react';
import { Info } from '../data/maindata';
import { getIcon } from '../utils/iconMapper';
import SocialLinks from './ui/SocialLinks';

const TopNavbar = () => {
  const { topNavbar } = Info;
  const [isVisible, setIsVisible] = useState(true);
  const navbarRef = useRef(null);
  const prevScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - prevScrollY.current;

      if (scrollDelta > 5 && currentScrollY > 30) {
        setIsVisible(false);
      } else if (scrollDelta < 0 || currentScrollY < 20) {
        setIsVisible(true);
      }

      prevScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      ref={navbarRef}
      className={`
        fixed top-0 left-0 right-0 z-50 
        bg-gradient-to-r from-lime-300 to-lime-400 text-white shadow-md
        transition-transform duration-150 ease-out
        transform text-xs
        ${isVisible ? 'translate-y-0' : '-translate-y-full'}
        h-8
      `}
    >
      <div className="container mx-auto px-3 h-full">
        <div className="flex items-center justify-center h-full">
          
          {/* All content centered in one row */}
          <div className="flex items-center justify-center gap-4 md:gap-8">
            
            {/* Company Name - Always visible */}
            <div className="flex font-bold text-blue-400 truncate max-w-[120px] sm:max-w-none gap-1 items-center">
            {getIcon(topNavbar.motoIcons[1], { size: 15, className: "text-blue-400" })}{topNavbar.companyMoto} {getIcon(topNavbar.motoIcons[0], { size: 15, className: "text-blue-400" })}
            </div>

            {/* Divider */}
            <div className="hidden sm:block h-4 w-px bg-blue-400"></div>

            {/* Contact Info - Centered */}
            <div className="hidden sm:flex items-center gap-4">
              <a
                href={topNavbar.contactInfo.phone.href}
                className="flex items-center gap-1 hover:text-blue-100 transition-colors"
              >
                {getIcon('Phone', { size: 12, className: "text-blue-400" })}
                <span className="text-blue-400">Support</span>
              </a>
              
              <div className="flex items-center gap-1">
                {getIcon('Clock', { size: 12, className: "text-blue-400" })}
                <span className="text-blue-400">24/7</span>
              </div>
              
              
              <div className="flex items-center gap-1">
              <a 
                href={topNavbar.contactInfo.location.href}
                className="flex items-center gap-1 hover:text-blue-100 transition-colors"
                title={topNavbar.contactInfo.location.text}
              >
                {getIcon('mapPin', { size: 12, className: "text-blue-400" })}
                <span className="hidden md:inline text-blue-400">Location</span>
              </a>
            </div>
            </div>

            {/* Divider */}
            <div className="hidden sm:block h-4 w-px bg-blue-400"></div>

            {/* Social Icons - Centered */}
            <div className="flex items-center gap-3 ">
            
    <SocialLinks 
      variant="minimal"
      iconSize="sm"
      spacing="tight"
      className="ml-4"
      iconClass="hover:text-blue-400"
    />
  </div>
        

          </div>
        </div>
      </div>
    </div>
  );
};

export default TopNavbar;




