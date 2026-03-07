import React from 'react';
import { Icon } from '../utils/iconMapper'; // Import Icon component, not getIcon
import { benefits } from '../data/maindata';

const BenefitsSection = () => {
  return (
    <section className="relative py-20">
      {/* Section header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Why Choose Our{' '}
          <span className="bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
            IoT Platform
          </span>
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Everything you need to build, manage, and scale your IoT infrastructure
        </p>
      </div>

      {/* Benefits grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((benefit, index) => {
          return (
            <div
              key={index}
              className="group p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-teal-500/50 transition-all duration-500 hover:transform hover:-translate-y-2"
              style={{ 
                animation: `slideUp 0.5s ease-out ${index * 0.1}s forwards`,
                opacity: 0 
              }}
            >
              {/* Icon with gradient background - using Icon component */}
              <div className={`w-14 h-14  ${benefit.color} p-3 bg-opacity-20 group-hover:scale-110 transition-transform duration-300`}>
                <Icon 
                  name={benefit.icon} 
                  className="w-full h-full text-white" 
                  strokeWidth={1.5} 
                />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-2 group-hover:text-teal-400 transition-colors">
                {benefit.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Add slideUp animation if not in global styles */}
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default BenefitsSection;