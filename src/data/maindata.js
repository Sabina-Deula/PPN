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

// Main content data for the application
export const SERVICES = [
  {
    id: 'iot',
    name: 'IoT Solutions',
    description: 'Internet of Things solutions for smart businesses',
    icon: 'iot'
  },
  {
    id: 'cloud',
    name: 'Cloud Infrastructure',
    description: 'Scalable cloud solutions for your business',
    icon: 'cloud'
  },
  {
    id: 'software',
    name: 'Custom Software Development',
    description: 'Tailored software solutions for your needs',
    icon: 'code'
  },
  {
    id: 'consulting',
    name: 'IT Consulting',
    description: 'Expert IT advice and strategy',
    icon: 'consulting'
  },
  {
    id: 'security',
    name: 'Network Security',
    description: 'Comprehensive security solutions',
    icon: 'security'
  },
  {
    id: 'analytics',
    name: 'Data Analytics',
    description: 'Data-driven insights for growth',
    icon: 'analytics'
  },
  {
    id: 'other',
    name: 'Other',
    description: 'Custom requirements',
    icon: 'other'
  }
];

export const WHY_CHOOSE_US = [
  {
    id: 1,
    title: "Local Expertise",
    text: "Local expertise in Nepal's IT landscape",
    icon: 'map'
  },
  {
    id: 2,
    title: "Proven Solutions",
    text: 'Proven IoT and IT solutions',
    icon: 'check'
  },
  {
    id: 3,
    title: "24/7 Support",
    text: '24/7 technical support',
    icon: 'support'
  },
  {
    id: 4,
    title: "Tailored Approach",
    text: 'Tailored for your business needs',
    icon: 'customize'
  }
];

export const DEMO_OPTIONS = [
  {
    type: 'live',
    title: 'Live Demo',
    description: 'Personalized walkthrough with our team via call or meeting',
    icon: 'calendar'
  },
  {
    type: 'video',
    title: 'Watch Video Demo',
    description: 'Quick overview video sent directly to your email',
    icon: 'play'
  }
];

export const CONTACT_OPTIONS = [
  {
    value: 'whatsapp',
    label: 'WhatsApp',
    icon: 'messageCircle'
  },
  {
    value: 'phone',
    label: 'Phone Call',
    icon: 'phone'
  },
  {
    value: 'email',
    label: 'Email',
    icon: 'mail'
  }
];

export const INITIAL_FORM_STATE = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  preferredContact: 'whatsapp',
  demoType: 'live',
  message: ''
};


export const benefits = [
  {
    title: 'Real-time Monitoring',
    description: 'Monitor your devices and assets in real-time with instant alerts',
    icon: 'activity',
  },
  {
    title: 'Predictive Maintenance',
    description: 'Reduce downtime with AI-powered predictive analytics',
    icon: 'lineChart',
   },
  {
    title: 'Secure Connectivity',
    description: 'End-to-end encryption and enterprise-grade security',
    icon: 'lock',
  },
  {
    title: 'Scalable Platform',
    description: 'From hundreds to millions of devices, we grow with you',
    icon: 'trendingUp',
  },
  {
    title: 'Edge Computing',
    description: 'Process data at the edge for low-latency responses',
    icon: 'zap',
  },
  {
    title: 'Global Scale',
    description: 'Deploy and manage devices across the globe',
    icon: 'globe',
  }
];

export const solutions = [
  {
    id: 'industrial',
    title: 'Industrial IoT',
    description: 'Smart manufacturing, predictive maintenance, and process optimization for Industry 4.0',
    features: ['Real-time production monitoring', 'Predictive maintenance', 'Quality control automation', 'Asset tracking'],
    icon: 'factory',
    color: 'from-teal-500 to-blue-500',
    useCases: [
      { title: 'Manufacturing Plant', description: 'Real-time production monitoring with 99.9% uptime' },
      { title: 'Oil & Gas', description: 'Remote equipment monitoring and leak detection' },
      { title: 'Warehouse', description: 'Automated inventory tracking and management' }
    ]
  },
  {
    id: 'smarthome',
    title: 'Smart Home',
    description: 'Connected living spaces with intelligent automation and energy efficiency',
    features: ['Smart lighting control', 'Climate automation', 'Security systems', 'Energy monitoring'],
    icon: 'home',
    color: 'from-purple-500 to-pink-500',
    useCases: [
      { title: 'Residential', description: 'Automated lighting and temperature control' },
      { title: 'Smart Apartments', description: 'Centralized building management' },
      { title: 'Senior Living', description: 'Safety monitoring and emergency alerts' }
    ]
  },
  {
    id: 'security',
    title: 'IoT Security',
    description: 'Enterprise-grade security solutions for connected devices and networks',
    features: ['Device authentication', 'Encrypted communication', 'Threat detection', 'Compliance management'],
    icon: 'shield',
    color: 'from-orange-500 to-red-500',
    useCases: [
      { title: 'Corporate Security', description: 'End-to-end encryption for sensitive data' },
      { title: 'Healthcare', description: 'HIPAA-compliant device security' },
      { title: 'Financial Services', description: 'Fraud detection and prevention' }
    ]
  },
  {
    id: 'analytics',
    title: 'Analytics',
    description: 'Advanced data analytics and AI-powered insights for business optimization',
    features: ['Real-time dashboards', 'Predictive analytics', 'Custom reports', 'Machine learning'],
    icon: 'barChart',
    color: 'from-green-500 to-teal-500',
    useCases: [
      { title: 'Retail Analytics', description: 'Customer behavior and inventory optimization' },
      { title: 'Predictive Maintenance', description: 'AI-driven equipment failure prediction' },
      { title: 'Energy Analytics', description: 'Consumption patterns and optimization' }
    ]
  }
];


export const useCases = [
  {
    title: 'Smart Manufacturing',
    description: 'Reduce downtime by 45% with predictive maintenance',
    icon: 'factory', // Changed from emoji
    stats: '45% reduction',
    color: 'from-teal-500 to-blue-500',
    metric: '98% uptime'
  },
  {
    title: 'Fleet Management',
    description: 'Optimize routes and reduce fuel consumption by 30%',
    icon: 'truck', // Changed from emoji
    stats: '30% savings',
    color: 'from-orange-500 to-red-500',
    metric: '2.5M km tracked'
  },
  {
    title: 'Energy Management',
    description: 'Cut energy costs by 25% with smart monitoring',
    icon: 'zap', // Changed from emoji
    stats: '25% reduction',
    color: 'from-yellow-500 to-orange-500',
    metric: '1.2M kWh saved'
  },
  {
    title: 'Smart Healthcare',
    description: 'Remote patient monitoring with 99.9% accuracy',
    icon: 'activity', // Changed from emoji
    stats: '60% faster',
    color: 'from-purple-500 to-pink-500',
    metric: '10k+ patients'
  },
  {
    title: 'Smart Agriculture',
    description: 'Precision farming with real-time soil monitoring',
    icon: 'globe',
    stats: '40% water saving',
    color: 'from-green-500 to-teal-500',
    metric: '500+ farms'
  },
  {
    title: 'Supply Chain',
    description: 'End-to-end visibility with real-time tracking',
    icon: 'package',
    stats: '99.9% accuracy',
    color: 'from-blue-500 to-indigo-500',
    metric: '1M+ shipments'
  }
];


export const IOT_PRODUCTS = [
  {
    id: "pad-vending",
    name: "PAD Vending Machine",
    category: "IoT Hardware",
    tag: "Smart Vending",
    icon: "cpu",
    description: "Automated sanitary pad vending machine with IoT connectivity for real-time stock monitoring and cashless payments.",
    features: ["Cashless Payment", "Remote Monitoring", "Stock Alerts", "Usage Analytics", "RFID Detection"],
    variants: [
      { label: "Normal Push Button", price: "NRs. 14,000" },
      { label: "RF ID Detection", price: "NRs. 25,000" },
      { label: "Push button with display", price: "NRs. 20,000" },
    ],
    badge: "Smart Device",
    gradient: "from-cyan-400/20 to-blue-400/20",
  },
  {
    id: "attendance-system",
    name: "Attendance System",
    category: "IoT Hardware",
    tag: "Biometric",
    icon: "fingerprint",
    description: "Advanced biometric attendance system with fingerprint and face detection for accurate employee tracking and management.",
    features: ["Fingerprint Scanner", "Face Detection", "Cloud Sync", "Auto Reports", "Multi-site Support"],
    variants: [
      { label: "Fingerprint only", price: "Custom Quote" },
      { label: "Face detection", price: "Custom Quote" },
      { label: "Fingerprint + Face", price: "Custom Quote" },
    ],
    badge: "with Face Detection",
    gradient: "from-lime-400/20 to-green-400/20",
  },
  {
    id: "water-sensor",
    name: "Water Sensor",
    category: "IoT Hardware",
    tag: "Sensor",
    icon: "droplets",
    description: "Smart water level and quality monitoring sensor system. Real-time alerts and automated pump control for tanks and reservoirs.",
    features: ["Level Detection", "Quality Monitoring", "Auto Pump Control", "SMS Alerts", "Data Logging"],
    variants: [
      { label: "Basic Level Sensor", price: "Custom Quote" },
      { label: "Quality + Level", price: "Custom Quote" },
    ],
    badge: "Smart Sensor",
    gradient: "from-cyan-400/20 to-blue-400/20",
  },
  {
    id: "traffic-light",
    name: "Traffic Light",
    category: "IoT Hardware",
    tag: "AI System",
    icon: "trafficcone",
    description: "AI-powered traffic management system with density-based signal control to reduce congestion and optimize traffic flow.",
    features: ["Density Detection", "AI Optimization", "Camera Integration", "Traffic Analytics", "Remote Control"],
    variants: [
      { label: "Single Junction", price: "Custom Quote" },
      { label: "Multi-Junction", price: "Custom Quote" },
    ],
    badge: "Density Based",
    gradient: "from-lime-400/20 to-cyan-400/20",
  },
  {
    id: "irrigation",
    name: "Irrigation System",
    category: "IoT Hardware",
    tag: "Smart Farming",
    icon: "sprout",
    description: "Automated irrigation system with soil moisture sensing, weather integration, and scheduled watering for optimal crop health.",
    features: ["Soil Moisture", "Weather API", "Scheduled Watering", "App Control", "Water Usage Reports"],
    variants: [
      { label: "Small Farm", price: "Custom Quote" },
      { label: "Large Farm", price: "Custom Quote" },
    ],
    badge: "Smart Farming",
    gradient: "from-lime-400/20 to-green-400/20",
  },
];

export const DIGITAL_SERVICES = [
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    category: "Digital Services",
    tag: "Marketing",
    icon: "megaphone",
    description: "Full-spectrum digital marketing services including SEO, social media campaigns, Google Ads, and content strategy to grow your brand online.",
    features: ["SEO Optimization", "Social Media Management", "Google Ads", "Content Strategy", "Analytics Reports"],
    variants: [
      { label: "Starter Package", price: "Custom Quote" },
      { label: "Growth Package", price: "Custom Quote" },
      { label: "Enterprise Package", price: "Custom Quote" },
    ],
    badge: "Growth",
    gradient: "from-cyan-400/20 to-blue-400/20",
  },
  {
    id: "website-development",
    name: "Website Development",
    category: "Digital Services",
    tag: "Development",
    icon: "globe",
    description: "Custom website design and development with modern technologies, responsive layouts, and SEO optimization for your business.",
    features: ["Custom Design", "Mobile Responsive", "SEO Ready", "CMS Integration", "Fast Performance"],
    variants: [
      { label: "Landing Page", price: "Custom Quote" },
      { label: "Business Website", price: "Custom Quote" },
      { label: "E-commerce Platform", price: "Custom Quote" },
    ],
    badge: "Custom Built",
    gradient: "from-lime-400/20 to-cyan-400/20",
  },
  {
    id: "app-development",
    name: "App Development",
    category: "Digital Services",
    tag: "Mobile",
    icon: "smartphone",
    description: "Native and cross-platform mobile app development for iOS and Android with modern UI/UX and robust backend integration.",
    features: ["iOS & Android", "UI/UX Design", "Backend Integration", "Push Notifications", "App Store Deployment"],
    variants: [
      { label: "Basic App", price: "Custom Quote" },
      { label: "Advanced App", price: "Custom Quote" },
      { label: "Enterprise App", price: "Custom Quote" },
    ],
    badge: "Mobile First",
    gradient: "from-cyan-400/20 to-blue-400/20",
  },
  {
    id: "graphics-design",
    name: "Graphics Designing",
    category: "Digital Services",
    tag: "Creative",
    icon: "palette",
    description: "Professional graphic design services for brand identity, social media, print materials, and digital marketing assets.",
    features: ["Logo & Branding", "Social Media Posts", "Print Design", "UI/UX Design", "Brand Guidelines"],
    variants: [
      { label: "Logo Package", price: "Custom Quote" },
      { label: "Brand Identity", price: "Custom Quote" },
      { label: "Monthly Retainer", price: "Custom Quote" },
    ],
    badge: "Creative",
    gradient: "from-lime-400/20 to-cyan-400/20",
  },
  {
    id: "seo-services",
    name: "SEO",
    category: "Digital Services",
    tag: "Marketing",
    icon: "trendingUp",
    description: "Data-driven SEO services to improve your website's search engine rankings and drive organic traffic to your business.",
    features: ["Keyword Research", "On-Page SEO", "Link Building", "Technical Audit", "Monthly Reports"],
    variants: [
      { label: "Local SEO", price: "Custom Quote" },
      { label: "National SEO", price: "Custom Quote" },
    ],
    badge: "Rank Higher",
    gradient: "from-cyan-400/20 to-blue-400/20",
  },
  {
    id: "ecommerce-website",
    name: "E-Commerce Website",
    category: "Digital Services",
    tag: "E-Commerce",
    icon: "shoppingcart",
    description: "Complete e-commerce solutions with product catalog, payment gateway integration, order management, and inventory tracking.",
    features: ["Product Catalog", "Payment Gateway", "Order Management", "Inventory System", "Delivery Tracking"],
    variants: [
      { label: "Starter Store", price: "Custom Quote" },
      { label: "Full Platform", price: "Custom Quote" },
    ],
    badge: "Online Store",
    gradient: "from-lime-400/20 to-green-400/20",
  },
  {
    id: "animation",
    name: "Animation",
    category: "Digital Services",
    tag: "Video",
    icon: "video",
    description: "Professional 2D/3D animation services for product explainers, promotional videos, and social media content.",
    features: ["2D Animation", "3D Animation", "Motion Graphics", "Explainer Videos", "Storyboarding"],
    variants: [
      { label: "Short Animation", price: "Custom Quote" },
      { label: "Explainer Video", price: "Custom Quote" },
      { label: "Full Production", price: "Custom Quote" },
    ],
    badge: "Visual Story",
    gradient: "from-cyan-400/20 to-blue-400/20",
  },
];