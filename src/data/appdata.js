// data/appData.js
// Performance optimization utilities - ADD THIS SECTION
export const performanceUtils = {
  // Lazy load images
  lazyLoadImages: () => {
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const image = entry.target;
            if (image.dataset.src) {
              image.src = image.dataset.src;
            }
            if (image.dataset.srcset) {
              image.srcset = image.dataset.srcset;
            }
            imageObserver.unobserve(image);
          }
        });
      }, {
        rootMargin: '50px 0px',
        threshold: 0.1
      });

      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
      });
    }
  },

  // Preload critical resources
  preloadResources: () => {
    if (typeof document !== 'undefined') {
      const links = [
        { 
          rel: 'preload', 
          href: '/fonts/Inter.woff2', 
          as: 'font', 
          type: 'font/woff2',
          crossOrigin: 'anonymous'
        }
      ];

      links.forEach(linkConfig => {
        const preloadLink = document.createElement('link');
        Object.assign(preloadLink, linkConfig);
        document.head.appendChild(preloadLink);
      });
    }
  },

  // Debounce function for performance
  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Throttle function for performance
  throttle: (func, limit) => {
    let inThrottle;
    return function executedFunction(...args) {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Optimize scroll events
  optimizeScroll: (callback) => {
    if (typeof window !== 'undefined') {
      let ticking = false;
      const optimizedCallback = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            callback();
            ticking = false;
          });
          ticking = true;
        }
      };
      window.addEventListener('scroll', optimizedCallback, { passive: true });
      return () => window.removeEventListener('scroll', optimizedCallback);
    }
  }
};
// Main App Configuration
export const appConfig = {
  // Scroll behavior configuration
  scrollConfig: {
    hideThreshold: 50,
    showThreshold: 10,
    throttleDelay: 50,
    mainNavbarOffset: 45
  },

  // Responsive breakpoints
  breakpoints: {
    mobile: 640,
    tablet: 768,
    laptop: 1024,
    desktop: 1280
  },

  // Animation settings
  animations: {
    topNavbarTransition: 300,
    mainNavbarTransition: 400,
    fadeIn: 200,
    slide: 300
  },

  // API endpoints
  api: {
    baseURL: "https://pariwartanprabidhinepal.com",
    endpoints: {
      contact: "/api/v1/contact",
      support: "/api/v1/support",
      iotDemo: "/api/v1/iot/demo"
    }
  },

  // SEO metadata
  seo: {
    defaultTitle: "Pariwartan Prabidhi Nepal - IT & IoT Innovators",
    defaultDescription: "Leading IT services and IoT solutions provider with 500+ projects completed.",
    keywords: ["IT Services", "IoT Solutions", "Cybersecurity", "Cloud Computing", "Smart Devices"]
  }
};

// Company Information
export const company = {
  name: "Pariwartan Prabidhi Nepal",
  tagline: "Technology for Change",
  fullName: "Pariwartan Prabidhi Nepal Pvt. Ltd.",
  description: "Leading IT & IoT solutions provider driving digital transformation and innovation across industries.",
  
  // Contact Information
  email: "parivartanprabidhinepal@gmail.com",
  phone: "+977 986-7297500",
  phoneRaw: "+9779867297500",
  whatsapp: "https://wa.me/9779867297500",
  whatsappMessage: "Hello%20I%20would%20like%20to%20inquire%20about%20your%20services",
  address: "Mahalaxmi, Lalitpur, Nepal",
  hours: "Sun-Fri: 9AM-6PM",
  emergencySupport: "24/7 Available",
  
  // Business Information
  founded: "2023",
  employees: "50+",
  projects: "500+",
  satisfactionRate: "98%",
  certifications: ["ISO 27001", "IoT Security Certified", "Microsoft Gold Partner"],
  headquarters: "Mahalaxmi-Lalitpur, Nepal"
};

// Social Media Configuration
export const socialMedia = {
  facebook: {
    name: "facebook",
    icon: "facebook",
    url: "https://www.facebook.com/search/top/?q=%E0%A4%AA%E0%A4%B0%E0%A4%BF%E0%A4%B5%E0%A4%B0%E0%A5%8D%E0%A4%A4%E0%A4%A8%20%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%AC%E0%A4%BF%E0%A4%A7%E0%A4%BF%20%E0%A4%A8%E0%A5%87%E0%A4%AA%E0%A4%BE%E0%A4%B8%20",
    brandColor: "#1877F2",
    colorClass: "hover:bg-[#1877F2]",
  },
  twitter: {
    name: "twitter",
    icon: "twitter",
    url: "#",
    brandColor: "#1DA1F2",
    colorClass: "hover:bg-[#1DA1F2]",
  },
  linkedin: {
    name: "linkedin",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/pariwartan-prabidhi-nepal-ba296a3a3?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    brandColor: "#0A66C2",
    colorClass: "hover:bg-[#0A66C2]",
  },
  youtube: {
    name: "youtube",
    icon: "youtube",
    url: "https://www.youtube.com/@pariwartanprabidhinepal",
    brandColor: "#FF0000",
    colorClass: "hover:bg-[#FF0000]",
  },
  instagram: {
    name: "instagram",
    icon: "instagram",
    url: "https://www.instagram.com/pariwartan_prabidhi_nepal/?__pwa=1",
    brandColor: "#E4405F",
    colorClass: "hover:bg-[#FF0000]",
  },
};

// Services Data
export const services = [
  {
    id: 1,
    icon: 'cloud',
    title: "Cloud Solutions",
    description: "Secure and scalable cloud infrastructure for businesses of all sizes.",
    features: ["AWS/Azure/GCP", "Cloud Migration", "Managed Services", "Disaster Recovery"],
    color: "from-blue-500 to-cyan-400"
  },
  {
    id: 2,
    icon: 'shield',
    title: "Cybersecurity",
    description: "Comprehensive security solutions to protect your digital assets.",
    features: ["Threat Detection", "Network Security", "Compliance", "Penetration Testing"],
    color: "from-blue-500 to-cyan-400"
  },
  {
    id: 3,
    icon: 'cpu',
    title: "IoT Development",
    description: "Custom IoT solutions for smart homes, industries, and cities.",
    features: ["Sensor Networks", "Device Integration", "Real-time Analytics", "Custom Hardware"],
    color: "from-blue-500 to-cyan-400"
  },
  {
    id: 4,
    icon: 'wifi',
    title: "Network Solutions",
    description: "High-speed, reliable networking infrastructure setup.",
    features: ["WiFi Solutions", "Structured Cabling", "Network Security", "VPN Setup"],
    color: "from-blue-500 to-cyan-400"
  },
  {
    id: 5,
    icon: 'database',
    title: "Database Management",
    description: "Optimized database solutions for performance and scalability.",
    features: ["SQL/NoSQL", "Backup & Recovery", "Performance Tuning", "Data Migration"],
    color: "from-blue-500 to-cyan-400"
  },
  {
    id: 6,
    icon: 'code',
    title: "Custom Software",
    description: "Tailored software solutions for unique business needs.",
    features: ["Web Applications", "Mobile Apps", "Enterprise Software", "API Development"],
    color: "from-blue-500 to-cyan-400"
  }
];

// IoT Solutions
export const iotSolutions = [
  {
    id: 1,
    icon: 'smartphone',
    title: "Smart Home Automation",
    description: "Automated home systems for security, energy management, and comfort.",
    applications: ["Lighting Control", "Security Systems", "Climate Control", "Entertainment"]
  },
  {
    id: 2,
    icon: 'cctv',
    title: "Smart Surveillance",
    description: "AI-powered surveillance systems with real-time monitoring and alerts.",
    applications: ["Facial Recognition", "Motion Detection", "Remote Monitoring", "Cloud Storage"]
  },
  {
    id: 3,
    icon: 'globe',
    title: "Smart City Solutions",
    description: "IoT solutions for urban planning and resource management.",
    applications: ["Traffic Management", "Waste Management", "Energy Monitoring", "Public Safety"]
  },
  {
    id: 4,
    icon: 'server',
    title: "Industrial IoT",
    description: "Automation and monitoring for manufacturing and production facilities.",
    applications: ["Predictive Maintenance", "Asset Tracking", "Quality Control", "Supply Chain"]
  }
];

// Stats & Metrics
export const stats = [
  { id: 1, value: "500+", label: "Projects Completed", icon: "checkCircle" },
  { id: 2, value: "100+", label: "Happy Clients", icon: "users" },
  { id: 3, value: "24/7", label: "Support", icon: "headphones" },
  { id: 4, value: "98%", label: "Satisfaction Rate", icon: "award" },
  { id: 5, value: "50+", label: "IoT Devices Deployed", icon: "cpu" },
  { id: 6, value: "5+", label: "Years Experience", icon: "clock" }
];

// Technologies
export const technologies = [
  "React.js", "Node.js", "Python", "Java", "AWS", "Azure", "Google Cloud", 
  "Docker", "Kubernetes", "TensorFlow", "PyTorch", "Arduino", "Raspberry Pi", 
  "MQTT", "CoAP", "MySQL", "PostgreSQL", "MongoDB", "Redis", "Firebase",
  "React Native", "Flutter", "IoT Protocols", "REST APIs", "GraphQL"
];

// Quick Links
export const quickLinks = [
  { label: "Home", href: "/", icon: "arrowRight" },
  { label: "About Us", href: "/about", icon: "arrowRight" },
  { label: "IT Services", href: "/it-services", icon: "arrowRight" },
  { label: "IoT Solutions", href: "/iot-solutions", icon: "arrowRight" },
  { label: "Case Studies", href: "/portfolio", icon: "arrowRight" },
  { label: "Contact", href: "/contact", icon: "arrowRight" },
];

// Colors & Theme
export const colors = {
  primary: {
    blue: "#3B82F6",
    lime: "#84CC16",
    gradient: "from-blue-500 to-lime-400",
  },
  background: {
    dark: "#0F172A",
    light: "#1E293B",
  },
  text: {
    primary: "#FFFFFF",
    secondary: "#CBD5E1",
    muted: "#94A3B8",
  },
};

// Map Configuration
export const map = {
  embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.7590596281535!2d85.32022667539122!3d27.69558897618962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19b19295555f%3A0xabfe5f4b310f97de!2sMahalaxmi%20Temple!5e0!3m2!1sen!2snp!4v1700000000000!5m2!1sen!2snp",
  latitude: 27.695589,
  longitude: 85.320227,
  address: "Mahalaxmi Temple Area, Lalitpur, Nepal",
  zoom: 15,
};

// Helper functions
export const getSocialLinks = (platforms = []) => {
  if (platforms.length === 0) {
    return Object.values(socialMedia);
  }
  return platforms
    .map(platform => socialMedia[platform])
    .filter(Boolean);
};

export const getFullWhatsappUrl = (message = company.whatsappMessage) => {
  return `${company.whatsapp}?text=${message}`;
};

export const getPhoneHref = () => {
  return `tel:${company.phoneRaw}`;
};

export const getEmailHref = (subject = "", body = "") => {
  let href = `mailto:${company.email}`;
  if (subject || body) {
    const params = new URLSearchParams();
    if (subject) params.append("subject", subject);
    if (body) params.append("body", body);
    href += `?${params.toString()}`;
  }
  return href;
};

// Utility functions
export const scrollUtils = {
  createSmoothScrollHandler: (setIsVisible, setIsScrolled) => {
    let lastScrollY = 0;
    let ticking = false;
    
    return () => {
      const currentScrollY = window.scrollY;
      
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (setIsScrolled) {
            setIsScrolled(currentScrollY > 50);
          }
          
          const scrollDelta = currentScrollY - lastScrollY;
          if (scrollDelta > 20 && currentScrollY > 100) {
            setIsVisible(false);
          } else if (scrollDelta < -10 || currentScrollY < 50) {
            setIsVisible(true);
          }
          
          lastScrollY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };
  },

  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  scrollToSection: (elementId, offset = 80) => {
    const element = document.getElementById(elementId);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }
};

// Device utilities
export const deviceUtils = {
  isTouchDevice: () => {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  },

  getScreenSize: () => {
    const width = window.innerWidth;
    const { mobile, tablet, laptop, desktop } = appConfig.breakpoints;
    
    if (width < mobile) return 'mobile';
    if (width < tablet) return 'tablet';
    if (width < laptop) return 'laptop';
    return 'desktop';
  },

  isIOS: () => {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  }
};

export const testimonials = [
  {
    id: 1,
    name: "Rajesh Shrestha",
    position: "CEO, Tech Solutions Nepal",
    content: "Pariwartan Prabidhi transformed our entire IT infrastructure. Their IoT solutions helped us reduce operational costs by 40%.",
    rating: 5
  },
  {
    id: 2,
    name: "Sita Sharma",
    position: "CTO, Smart Homes Ltd.",
    content: "The team delivered exceptional cloud migration services. Their support has been outstanding throughout.",
    rating: 5
  },
  {
    id: 3,
    name: "Anil Kumar",
    position: "Operations Manager, Industrial Corp",
    content: "Their industrial IoT solutions revolutionized our manufacturing process. Highly recommended!",
    rating: 5
  }
];

// Client Logos
export const clientLogos = [
  { name: "Nepal Telecom", logo: "/logos/ntc.png" },
  { name: "NIC Asia Bank", logo: "/logos/nicasia.png" },
  { name: "CG Electronics", logo: "/logos/cg.png" },
  { name: "Smart Homes Nepal", logo: "/logos/smart.png" },
  { name: "Industrial Corp", logo: "/logos/industrial.png" }
];


// Export all as AppConstants object
export const AppConstants = {
  appConfig,
  company,
  socialMedia,
  services,
  iotSolutions,
  stats,
  technologies,
  testimonials,
  clientLogos,
  quickLinks,
  colors,
  map,
  scrollUtils,
  deviceUtils,
  performanceUtils,
  getSocialLinks,
  getFullWhatsappUrl,
  getPhoneHref,
  getEmailHref
};

export default AppConstants;


// Application configuration and constants
export const APP_CONFIG = {

  contactPhone: '+977 98XXXXXXXX',
  responseTime: '24 hours',
  primaryColor: '#00D9B5',
  email: 'info@parivartanprabidhi.com',
  address: 'Kathmandu, Nepal'
};

export const CONTACT_METHODS = {
  WHATSAPP: 'whatsapp',
  PHONE: 'phone',
  EMAIL: 'email'
};

export const DEMO_TYPES = {
  LIVE: 'live',
  VIDEO: 'video'
};

export const ANIMATION_CLASSES = {
  fadeIn: 'fade-in',
  slideIn: 'slide-in'
};




export const UI_TEXTS = {
  hero: {
    badge: 'Industry 4.0 Ready',
    title: 'IoT Solutions for the ',
    titleAccent: 'Future',
    subtitle: 'Transform your business with cutting-edge IoT technology. From smart automation to industrial-grade solutions, we connect your devices to unlock unprecedented efficiency.',
    primaryButton: 'Watch Demo',
    secondaryButton: 'Explore Solutions'
  },
  sections: {
    solutions: {
      title: 'Our ',
      titleAccent: 'IoT Solutions',
      subtitle: 'Comprehensive IoT platforms tailored for your industry'
    },
    applications: {
      title: 'Industry ',
      titleAccent: 'Applications',
      subtitle: 'Proven solutions across multiple sectors'
    }
  },
  cta: {
    title: 'Ready to Transform Your Business?',
    subtitle: 'Join leading companies leveraging IoT technology for unprecedented growth',
    primaryButton: 'Schedule Consultation',
    secondaryButton: 'Contact Sales'
  },
  buttons: {
    learnMore: 'Learn More',
    viewTech: 'View Technology'
  },
  labels: {
    performanceMetrics: 'Performance Metrics',
    technologyStack: 'Technology Stack'
  }
};

export const ANIMATIONS = {
  float: 'float 6s ease-in-out infinite',
  pulse: 'pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  glow: 'glow 3s ease-in-out infinite',
  slideUp: 'slideUp 0.8s ease forwards',
  fadeIn: 'fadeIn 1s ease forwards'
};

export const BREAKPOINTS = {
  mobile: '640px',
  tablet: '1024px',
  desktop: '1280px'
};



// App-level configuration and constants


export const SEO_DATA = {
  title: "Pariwartan Prabidhi Nepal - IoT Products & Digital Services",
  description: "Smart IoT hardware and digital services including PAD vending machines, attendance systems, water sensors, traffic lights, irrigation systems, and complete digital solutions.",
  keywords: "IoT, digital marketing, web development, app development, graphics design, SEO, e-commerce, animation, Nepal",
};

export const CATEGORY_INFO = {
  iot: {
    title: "IoT Products",
    description: "Smart hardware solutions for modern businesses and industries",
    badge: "IoT Hardware",
    badgeColor: "blue-400",
    icon: "cpu",
  },
  digital: {
    title: "Digital Services",
    description: "Complete digital solutions to grow your online presence",
    badge: "Digital Services",
    badgeColor: "lime-400",
    icon: "globe",
  }
};
