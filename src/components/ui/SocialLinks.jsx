// components/ui/SocialLinks.jsx
import React from 'react';
import { Icon } from '../../utils/iconMapper';
import { getSocialLinks } from '../../data/appdata';

const SocialLinks = ({
  variant = "default",
  className = "",
  iconSize = "default",
  showLabels = false,
  direction = "horizontal",
  spacing = "default",
  iconClass = "",
  linkClass = "",
  platforms = [],
}) => {
  // Get social links based on platforms filter
  const socialLinks = platforms.length > 0 
    ? getSocialLinks(platforms)
    : getSocialLinks();

  // Variant presets
  const variantConfigs = {
    default: {
      container: "flex space-x-3",
      link: "h-9 w-9 bg-white/20 hover:scale-110",
      icon: "h-4 w-4"
    },
    compact: {
      container: "flex space-x-2",
      link: "h-7 w-7 bg-white/10 hover:scale-105",
      icon: "h-3 w-3"
    },
    large: {
      container: "flex space-x-4",
      link: "h-11 w-11 bg-white/30 hover:scale-110",
      icon: "h-5 w-5"
    },
    outline: {
      container: "flex space-x-3",
      link: "h-9 w-9 border border-white/20 bg-transparent hover:bg-white/10 hover:border-white/40",
      icon: "h-4 w-4"
    },
    minimal: {
      container: "flex space-x-3",
      link: "h-8 w-8 bg-transparent hover:bg-white/5",
      icon: "h-3.5 w-3.5"
    }
  };

  // Spacing presets
  const spacingClasses = {
    tight: "space-x-2",
    default: "space-x-3",
    loose: "space-x-4",
    none: "space-x-0"
  };

  // Icon size presets
  const iconSizes = {
    xs: "h-3 w-3",
    sm: "h-3.5 w-3.5",
    default: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6"
  };

  const config = variantConfigs[variant] || variantConfigs.default;
  const spacingClass = spacingClasses[spacing] || spacingClasses.default;
  const iconSizeClass = iconSizes[iconSize] || config.icon;

  // Direction classes
  const directionClasses = {
    horizontal: `flex ${spacingClass}`,
    vertical: `flex flex-col ${spacingClass.replace('x', 'y')}`
  };

  const containerClass = `${directionClasses[direction]} ${config.container} ${className}`;

  return (
    <div className={containerClass}>
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.url}
          className={`
            ${config.link}
            ${social.colorClass}
            ${linkClass}
            rounded-full transition-all duration-300 
            flex items-center justify-center backdrop-blur-sm
            ${direction === 'vertical' ? 'mx-auto' : ''}
          `}
          aria-label={`Follow us on ${social.name}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon 
            name={social.icon} 
            className={`
              ${iconSizeClass}
              ${iconClass}
              text-white
            `} 
          />
          {showLabels && (
            <span className="ml-2 text-xs font-medium text-white hidden md:inline">
              {social.name.charAt(0).toUpperCase() + social.name.slice(1)}
            </span>
          )}
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;