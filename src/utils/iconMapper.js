// utils/iconMapper.js
import React from 'react';
import {
  Phone, Mail, Clock, MapPin,
  Facebook, Twitter, Instagram, Linkedin, Youtube,
  Home, Cpu, Globe, Server, Shield, Cloud, Database,
  Code, Wifi, Smartphone, Cctv, Zap, BarChart,
  Menu, X, Search, ChevronDown, ArrowRight,Check,
  CheckCircle, Users, Award, Headphones, DollarSign, Fingerprint, Droplets, TrafficCone, Sprout, 
  Megaphone, Palette, ShoppingCart,
  // Homepage specific icons
  Play, Target, Rocket, Lightbulb,
  TrendingUp, Briefcase,Settings, Settings as SettingsIcon,
  Star, ThumbsUp, ShieldCheck,
  Code2, ServerIcon, CpuIcon, GlobeIcon,
  Building,Building2, Factory, School, Truck,
  Layers, Package, Box, HardDrive,
  Battery, WifiOff, Bluetooth, Radio,
  Camera, Video, Mic, Volume2,
  Maximize2, Pause, Eye, EyeOff,
  Lock, Unlock, Bell, MessageCircle,Activity,LineChart,
  Calendar, FileText, HelpCircle,
  Download, Upload, Share, Bookmark, Heart,
  Monitor, Tablet, Printer, Mouse, Keyboard, Router ,Folder, Send
} from 'lucide-react';

// Map icon names to actual components
export const iconMap = {
  // Contact Icons
  phone: Phone,
  mail: Mail,
  clock: Clock,
  mapPin: MapPin,
  folder:Folder,
  send:Send,

  // Social Media
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
  
  // IT/IoT Icons
  home: Home,
  cpu: Cpu,
  globe: Globe,
  server: Server,
  shield: Shield,
  security: Shield,
  cloud: Cloud,
  database: Database,
  code: Code,
  wifi: Wifi,
  smartphone: Smartphone,
  cctv: Cctv,
  zap: Zap,
  barChart: BarChart,
  analytics: BarChart,
  linechart: LineChart,
  
  // UI Elements
  menu: Menu,
  x: X,
  search: Search,
  chevronDown: ChevronDown,
  arrowRight: ArrowRight,
  
  // Company Icons
  check: Check,
  checkCircle: CheckCircle,
  users: Users,
  award: Award,
  headphones: Headphones,
  support: Headphones,
  dollarSign: DollarSign,
  fingerprint: Fingerprint,
  droplets: Droplets,
  trafficcone: TrafficCone,
  megaphone: Megaphone,
  sprout: Sprout,
  palette: Palette,
  shoppingcart: ShoppingCart,
  iot:Settings,
  consulting:HelpCircle,
  
  // Homepage specific icons
  play: Play,
  target: Target,
  rocket: Rocket,
  lightbulb: Lightbulb,
  trendingUp: TrendingUp,
  briefcase: Briefcase,
  customize:Settings,
  settings: SettingsIcon,
  star: Star,
  thumbsUp: ThumbsUp,
  shieldCheck: ShieldCheck,
  code2: Code2,
  serverIcon: ServerIcon,
  cpuIcon: CpuIcon,
  globeIcon: GlobeIcon,
  
  // Business & Infrastructure
   building2:Building2,
  building: Building,
  factory: Factory,
  school: School,
  truck: Truck,
  layers: Layers,
  package: Package,
  box: Box,
  hardDrive: HardDrive,
  
  // Technology
  battery: Battery,
  wifiOff: WifiOff,
  bluetooth: Bluetooth,
  radio: Radio,
  
  // Media
  camera: Camera,
  video: Video,
  mic: Mic,
  volume2: Volume2,
  maximize2: Maximize2,
  pause: Pause,
  
  // Security & UI
  eye: Eye,
  eyeOff: EyeOff,
  lock: Lock,
  unlock: Unlock,
  bell: Bell,
  messageCircle: MessageCircle,
  
  // Documents
  calendar: Calendar,
  fileText: FileText,
  helpCircle: HelpCircle,
  other: HelpCircle,
  
  // Actions
  activity:Activity,
  download: Download,
  upload: Upload,
  share: Share,
  bookmark: Bookmark,
  heart: Heart,
  
  // Devices
  monitor: Monitor,
  tablet: Tablet,
  printer: Printer,
  mouse: Mouse,
  keyboard: Keyboard,
  router: Router
};

// Function to get icon component
export const getIcon = (iconName, props = {}) => {
  const IconComponent = iconMap[iconName?.toLowerCase()] || iconMap[iconName];
  
  if (!IconComponent) {
    console.warn(`Icon "${iconName}" not found in iconMap`);
    return null;
  }
  
  return React.createElement(IconComponent, props);
};

// Icon component for easy usage
export const Icon = ({ name, ...props }) => {
  const IconComponent = iconMap[name?.toLowerCase()] || iconMap[name];
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }
  
  return React.createElement(IconComponent, props);
};

// Export all icons for direct use
export {
  Phone, Mail, Clock, MapPin,
  Facebook, Twitter, Instagram, Linkedin, Youtube,
  Home, Cpu, Globe, Server, Shield, Cloud, Database,
  Code, Wifi, Smartphone, Cctv, Zap, BarChart,
  Menu, X, Search, ChevronDown, ArrowRight,
  CheckCircle, Users, Award, Headphones, DollarSign,
  // Export homepage icons too
  Play, Target, Rocket, Lightbulb,
  TrendingUp, Briefcase, SettingsIcon,
  Star, ThumbsUp,Folder, Send,Activity,LineChart,Fingerprint, Droplets, TrafficCone, Sprout,
  Megaphone, Palette, ShoppingCart,
};

