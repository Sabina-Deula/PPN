import { useState, useEffect, useRef } from 'react';
import { Info } from '../data/maindata';
import { getIcon } from '../utils/iconMapper';
import LOGO from '../assets/logo.png';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { mainNavbar, topNavbar } = Info;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');
  const [isScrolled, setIsScrolled] = useState(false);
   const [hoveredItem, setHoveredItem] = useState(null);
  const searchInputRef = useRef(null);
  const navbarRef = useRef(null);

  // Handle scroll for background change
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);



  return (
    <nav
      ref={navbarRef}
      className={`
        fixed left-0 right-0 z-40
        transition-all duration-500 ease-in-out
        ${isScrolled 
          ? 'bg-white dark:bg-gray-900/95 backdrop-blur-xl shadow-2xl py-4 top-0 h-20' // Smaller: h-16, py-2
          : 'bg-white shadow-md py-2 top-8 h-16' // Smaller: h-14, py-3, top-10
        }
        ${isMobileMenuOpen ? 'bg-white dark:bg-gray-900' : ''}
      `}
      style={{
        transition: 'top 0.3s ease-out, background-color 0.3s ease-out, padding 0.3s ease-out'
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          
          {/* Logo - Slightly smaller */}
         <div className="flex items-center space-x-2">
  <Link to="/" className="cursor-pointer">
    <img 
      src={LOGO} 
      alt="Logo" 
      className="h-13 w-auto rounded-full object-cover hover:opacity-80 transition-opacity" 
    />
  </Link>
</div>

          {/* Desktop Navigation - Same UI but tighter */}
          <div className="hidden lg:flex items-center space-x-1">
            {mainNavbar.menuItems.map((item) => (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <a
                  href={item.href}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg font-medium  // Smaller: px-3 py-2
                    transition-all duration-300 group
                    ${activeLink === item.label
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }
                  `}
                  onClick={() => setActiveLink(item.label)}
                >
                  <span className={activeLink === item.label ? 'text-blue-500' : 'text-gray-500'}>
                    {getIcon(item.icon, { size: 16 })} {/* Smaller: size 16 */}
                  </span>
                  <span className="text-sm">{item.label}</span> {/* text-sm */}
                  {item.submenu && (
                    <span className="ml-1 transition-transform group-hover:rotate-180">
                      {getIcon('chevronDown', { size: 14 })} {/* Smaller: size 14 */}
                    </span>
                  )}
                </a>

                {/* Submenu Dropdown - Same */}
                {item.submenu && hoveredItem === item.id && (
                  <div className="absolute left-0 mt-1 w-60 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 py-2 z-50 animate-fadeIn">
                    <div className="px-3 py-1.5 border-b border-gray-100 dark:border-gray-700">
                      <p className="font-semibold text-gray-800 dark:text-white text-sm">{item.label}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{item.description}</p>
                    </div>
                    {item.submenu.map((subItem, index) => (
                      <a
                        key={index}
                        href="#"
                        className="flex items-center gap-2 px-3 py-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                      >
                        <span className="text-blue-500">{getIcon(subItem.icon, { size: 14 })}</span>
                        <span className="text-sm text-gray-700 dark:text-gray-300">{subItem.label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Side Actions - Tighter spacing */}
          <div className="flex items-center space-x-3">
            
                

            {/* CTA Button - Smaller */}
            <a
              href={mainNavbar.ctaButton.href}
              className="hidden lg:flex items-center gap-1.5 bg-gradient-to-r from-lime-400 to-lime-500 text-white px-5 py-2 rounded-full font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm"
            >
              <span>{mainNavbar.ctaButton.text}</span>
              {getIcon(mainNavbar.ctaButton.icon, { size: 16 })}
            </a>

            {/* Mobile Menu Button - Smaller */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? getIcon('X', { size: 22 }) : getIcon('Menu', { size: 22 })}
            </button>
          </div>
        </div>

        {/* Mobile Menu - Slightly smaller */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 animate-slideDown">
            <div className="p-3">
              {/* Search in Mobile */}
              <div className="mb-4">
                <form onSubmit={handleSearch} className="flex">
                  <input
                    type="text"
                    placeholder="Search IT/IoT solutions..."
                    className="flex-grow px-3 py-2.5 rounded-l-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 outline-none text-sm"
                  />
                  <button 
                    type="submit"
                    className="bg-blue-500 text-white px-3 py-2.5 rounded-r-lg"
                  >
                    {getIcon('Search', { size: 18 })}
                  </button>
                </form>
              </div>

              {/* Mobile Menu Items */}
              <div className="space-y-0.5">
                {mainNavbar.menuItems.map((item) => (
                  <div key={item.id}>
                    <a
                      href={item.href}
                      className={`
                        flex items-center gap-3 px-3 py-3 rounded-lg font-medium
                        transition-colors
                        ${activeLink === item.label
                          ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }
                      `}
                      onClick={() => {
                        setActiveLink(item.label);
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      <span className={activeLink === item.label ? 'text-blue-500' : 'text-gray-500'}>
                        {getIcon(item.icon, { size: 18 })}
                      </span>
                      <div>
                        <div className="text-sm">{item.label}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                          {item.description}
                        </div>
                      </div>
                    </a>
                    
                    {/* Mobile Submenu */}
                    {item.submenu && (
                      <div className="ml-10 mt-0.5 space-y-0.5">
                        {item.submenu.map((subItem, index) => (
                          <a
                            key={index}
                            href="#"
                            className="flex items-center gap-2 px-3 py-1.5 text-xs text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                          >
                            <span>•</span>
                            {subItem.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Mobile CTA Buttons */}
              <div className="mt-4 space-y-2">
                <button className="w-full flex items-center justify-center gap-2 bg-blue-500 text-white px-3 py-2 rounded-lg font-semibold text-sm">
                  {getIcon('Headphones', { size: 16 })}
                  <span>24/7 Support: {topNavbar?.contactInfo?.phone?.text || "+1 (555) 123-4567"}</span>
                </button>
                <a
                  href={mainNavbar.ctaButton.href}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-400 to-green-500 text-white px-3 py-2 rounded-lg font-bold text-sm"
                >
                  <span>{mainNavbar.ctaButton.text}</span>
                  {getIcon(mainNavbar.ctaButton.icon, { size: 16 })}
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

