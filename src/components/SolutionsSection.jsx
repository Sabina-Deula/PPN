import React, { useState } from 'react';
import { Icon } from '../utils/iconMapper';
import { solutions } from '../data/maindata';

const SolutionsSection = () => {
  const [activeTab, setActiveTab] = useState('industrial');

  return (
    <section className="relative py-20">
      {/* Section header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Our{' '}
          <span className="bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
            Solutions
          </span>
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Comprehensive IoT solutions for every need
        </p>
      </div>

      {/* Tab buttons - horizontal scroll on mobile */}
      <div className="flex flex-nowrap md:flex-wrap justify-start md:justify-center gap-3 mb-12 overflow-x-auto pb-4 px-4 -mx-4 scrollbar-hide">
        {solutions.map((solution) => (
          <button
            key={solution.id}
            onClick={() => setActiveTab(solution.id)}
            className={`flex-shrink-0 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === solution.id
                ? 'bg-gradient-to-r from-teal-500 to-blue-500 text-white shadow-lg shadow-teal-500/25'
                : 'bg-white/5 text-gray-300 hover:bg-white/10 backdrop-blur-sm border border-white/10'
            }`}
          >
            <Icon name={solution.icon} className="w-4 h-4 inline-block mr-2" />
            {solution.title}
          </button>
        ))}
      </div>

      {/* Tab content - transparent */}
      {solutions.map(
        (solution) =>
          activeTab === solution.id && (
            <div
              key={solution.id}
              className="bg-white/5 backdrop-blur-sm p-6 md:p-8 rounded-xl border border-white/10"
              style={{ animation: 'fadeIn 0.5s ease-out' }}
            >
              <div className="grid md:grid-cols-2 gap-8">
                {/* Left column */}
                <div>
                  {/* Icon with gradient background */}
                  <div className={`w-20 h-20 mb-4 rounded-lg bg-gradient-to-r ${solution.color} p-4 bg-opacity-20`}>
                    <Icon name={solution.icon} className="w-full h-full text-white" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    {solution.title}
                  </h3>
                  <p className="text-gray-300 text-lg mb-6">{solution.description}</p>
                  
                  {/* Features list with icons */}
                  <ul className="space-y-3">
                    {solution.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-300">
                        <span className="text-teal-400 mr-3">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right column - Use Cases */}
                <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                  <h4 className="text-xl font-bold mb-4 flex items-center">
                    <span className="w-1 h-6 bg-teal-400 rounded-full mr-3"></span>
                    Use Cases
                  </h4>
                  <div className="space-y-4">
                    {solution.useCases.map((useCase, idx) => (
                      <div 
                        key={idx} 
                        className="p-4 bg-white/5 rounded-lg border border-white/10 hover:border-teal-500/30 transition-all duration-300 hover:translate-x-1"
                      >
                        <p className="font-medium text-white">{useCase.title}</p>
                        <p className="text-sm text-gray-400 mt-1">{useCase.description}</p>
                      </div>
                    ))}
                  </div>

                  {/* Stats card with animated gradient */}
                  <div className="mt-6 p-4 bg-gradient-to-r from-teal-500/10 to-blue-500/10 rounded-lg border border-teal-500/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 via-teal-500/5 to-blue-500/0 animate-pulse"></div>
                    <div className="relative">
                      <div className="text-sm text-gray-400">Implementation success</div>
                      <div className="text-3xl font-bold text-teal-400">98%</div>
                      <div className="text-xs text-gray-500">customer satisfaction rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
      )}

      {/* Add fadeIn animation and hide scrollbar */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Hide scrollbar for Chrome, Safari and Opera */
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        /* Hide scrollbar for IE, Edge and Firefox */
        .scrollbar-hide {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `}</style>
    </section>
  );
};

export default SolutionsSection;