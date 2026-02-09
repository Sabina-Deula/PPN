// data/mainData.js
import { 
  company, 
  services, 
  iotSolutions, 
  stats,
  quickLinks,
  testimonials,  // ✅ Import from appData
  clientLogos,   // ✅ Import from appData
  getSocialLinks 
} from './appdata';

export const Info = {
  // Top Navbar - Contact Information
  topNavbar: {
    companyMoto: "Change Powered by Technology",
    tagline: "Innovating IT & IoT Since 2023",
    motoIcons: [ "Globe", "Zap", "Code" ],
    contactInfo: {
      phone: { 
        text: company.phone, 
        icon: "Phone",
        href: `tel:${company.phoneRaw}`
      },
      hours: { 
        text: company.hours, 
        icon: "Clock"
      },
      location: {
        text: company.address,
        icon: "MapPin"
      }
    },
    // Use social links from appData
    socialLinks: getSocialLinks(['facebook', 'twitter', 'linkedin', 'youtube']),
  },

  // Main Navbar - IT/IoT Services
  mainNavbar: {
    menuItems: [
      { 
        id: 1, 
        label: "About Us", 
        href: "/about", 
        icon: "Users",
        description: "Our Company"
      },
      { 
        id: 2, 
        label: "IT Services", 
        href: "/it-services", 
        icon: "Server",
        description: "Enterprise IT Solutions",
        submenu: [
          { label: "Cloud Solutions", icon: "Cloud" },
          { label: "Cybersecurity", icon: "Shield" },
          { label: "Network Infrastructure", icon: "Wifi" },
          { label: "Data Management", icon: "Database" }
        ]
      },
      { 
        id: 3, 
        label: "IoT Solutions", 
        href: "/iot-solutions", 
        icon: "Cpu",
        description: "Smart Connected Devices",
        submenu: [
          { label: "Industrial IoT", icon: "Cpu" },
          { label: "Smart Home", icon: "Smartphone" },
          { label: "IoT Security", icon: "Shield" },
          { label: "Analytics", icon: "barChart" }
        ]
      },
      { 
        id: 4, 
        label: "Products", 
        href: "/products", 
        icon: "Cctv",
        description: "Our Hardware & Software"
      },
      {
        id: 5, 
        label: "Pricing", 
        href: "/pricing", 
        icon: "dollarSign",
        description: "Affordable Plans"
      },
      { 
        id: 6, 
        label: "Contact", 
        href: "/contact", 
        icon: "Phone",
        description: "Get in Touch"
      }
    ],
    ctaButton: {
      text: "Quick Quote",
      href: "/contact",
      icon: "Headphones"
    },
  },

  // Company Stats (for homepage) - Use from appData
  companyStats: stats.slice(0, 4),

  // Services Overview - Reference services from appData
  services: {
    it: services.slice(0, 4).map(service => ({
      name: service.title,
      icon: service.icon
    })),
    iot: iotSolutions.slice(0, 4).map(solution => ({
      name: solution.title,
      icon: solution.icon
    }))
  }
};

// Page-specific data
export const heroData = {
  title: "Innovating IT & IoT Solutions for Digital Nepal",
  description: `We provide cutting-edge technology solutions that drive transformation and growth for businesses across Nepal. With ${company.projects} completed, we're building the future today.`,
  ctaButtons: [
    { text: "Start Your Project", variant: "primary", href: "#contact" },
    { text: "View Our Work", variant: "outline", href: "#portfolio" }
  ],
  features: [
    { text: company.hours === "24/7 Available" ? "24/7 Support" : "Expert Support", icon: "headphones" },
    { text: "Latest Technology", icon: "zap" },
    { text: "Custom Solutions", icon: "settings" }
  ]
};

export const aboutData = {
  title: "About " + company.name,
  subtitle: company.tagline,
  description: `We are a leading IT and IoT solutions provider in Nepal, dedicated to driving digital transformation through innovative technology solutions. With ${company.employees} team members and ${company.projects} successful projects, we deliver exceptional results.`,
  points: [
    `${company.founded ? company.founded.includes('+') ? company.founded : company.founded + '+ Years' : "5+"} Years of Experience`,
    `${company.employees} Expert Team Members`,
    `${company.projects} Successful Projects`,
    `${company.satisfactionRate} Client Satisfaction`
  ],
  mission: "To empower businesses with cutting-edge technology solutions that drive growth, efficiency, and innovation.",
  vision: "To be Nepal's premier technology partner, leading the digital transformation journey for businesses across all sectors."
};

export const portfolioData = {
  title: "Our Recent Work",
  subtitle: "Case Studies",
  projects: [
    {
      id: 1,
      title: "Smart City Surveillance",
      category: "IoT Solutions",
      description: "AI-powered surveillance system for municipal security",
      technologies: ["AI/ML", "Computer Vision", "Cloud", "IoT"],
      results: ["40% crime reduction", "Real-time monitoring", "Automated alerts"]
    },
    {
      id: 2,
      title: "Cloud Migration for Bank",
      category: "Cloud Solutions",
      description: "Secure cloud infrastructure migration for financial institution",
      technologies: ["AWS", "Kubernetes", "Docker", "Security"],
      results: ["60% cost reduction", "99.9% uptime", "Enhanced security"]
    },
    {
      id: 3,
      title: "Industrial Automation",
      category: "IoT Development",
      description: "Smart factory automation system",
      technologies: ["IoT Sensors", "PLC", "SCADA", "Data Analytics"],
      results: ["30% productivity increase", "Predictive maintenance", "Energy savings"]
    }
  ]
};

export const teamData = {
  title: "Meet Our Experts",
  members: [
    {
      id: 1,
      name: "Rajesh Shrestha",
      role: "CEO & Founder",
      expertise: ["Cloud Architecture", "IoT", "Strategy"],
      experience: "10+ years"
    },
    {
      id: 2,
      name: "Sita Sharma",
      role: "CTO",
      expertise: ["Cybersecurity", "AI/ML", "Software Development"],
      experience: "8+ years"
    },
    {
      id: 3,
      name: "Anil Kumar",
      role: "IoT Lead",
      expertise: ["Embedded Systems", "Sensor Networks", "Hardware"],
      experience: "7+ years"
    },
    {
      id: 4,
      name: "Priya Adhikari",
      role: "Cloud Solutions Architect",
      expertise: ["AWS", "Azure", "DevOps", "Kubernetes"],
      experience: "6+ years"
    }
  ]
};


export const pageNavigation = {
  quickLinks: quickLinks,
  navLinks: [
    { id: 1, name: "Home", href: "#home" },
    { id: 2, name: "About", href: "#about" },
    { id: 3, name: "Services", href: "#services" },
    { id: 4, name: "IoT Solutions", href: "#iot" },
    { id: 5, name: "Case Studies", href: "#cases" },
    { id: 6, name: "Contact", href: "#contact" }
  ]
};

// Helper functions
export const getFullServices = () => services;
export const getFullIotSolutions = () => iotSolutions;
export const getCompanyInfo = () => company;
export const getAllSocialLinks = () => getSocialLinks();

// Re-export testimonials and clientLogos from appData
export { testimonials, clientLogos };

// Default export for easy imports
export default {
  Info,
  heroData,
  aboutData,
  portfolioData,
  teamData,
  clientLogos,   // ✅ Now from appData
  testimonials,  // ✅ Now from appData
  pageNavigation,
  getFullServices,
  getFullIotSolutions,
  getCompanyInfo,
  getAllSocialLinks
};