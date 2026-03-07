import React from 'react';
import { Icon } from '../utils/iconMapper';
import { useCases } from '../data/maindata';

const UseCasesSection = () => {
  return (
    <section className="relative py-20">
      {/* Section header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Real-World{' '}
          <span className="bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
            Use Cases
          </span>
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          See how companies are transforming with our IoT platform
        </p>
      </div>

      {/* Use cases grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {useCases.map((useCase, index) => (
          <div
            key={index}
            className="group p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-teal-500/50 transition-all duration-500 hover:transform hover:-translate-y-2"
            style={{ 
              animation: `slideUp 0.5s ease-out ${index * 0.1}s forwards`,
              opacity: 0 
            }}
          >
            {/* Header with icon and stats */}
            <div className="flex items-start justify-between mb-4">
              {/* Icon with gradient background */}
              <div className={`w-14 h-14 ${useCase.color} p-3 bg-opacity-20 group-hover:scale-110 transition-transform duration-300`}>
                <Icon name={useCase.icon} className="w-full h-full text-white" strokeWidth={1.5} />
              </div>
              
              {/* Stats badge */}
              <div className={`px-3 py-1 bg-gradient-to-r ${useCase.color} rounded-full text-xs font-medium text-white bg-opacity-20`}>
                {useCase.stats}
              </div>
            </div>
            
            {/* Content */}
            <h3 className="text-2xl font-bold mb-2 group-hover:text-teal-400 transition-colors">
              {useCase.title}
            </h3>
            <p className="text-gray-400 mb-4">
              {useCase.description}
            </p>

            {/* Additional metric (if available) */}
            {useCase.metric && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Performance</span>
                  <span className="text-sm font-semibold text-teal-400">{useCase.metric}</span>
                </div>
              </div>
            )}
          </div>
        ))}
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

export default UseCasesSection;