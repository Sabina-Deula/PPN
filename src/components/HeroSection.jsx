import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative py-20">
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge - transparent */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
          </span>
          <span className="text-sm font-medium text-gray-300">Enterprise IoT Platform</span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-teal-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Transform Your Business
          </span>
          <br />
          with Intelligent IoT
        </h1>

        {/* Description */}
        <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Connect, monitor, and optimize your operations in real-time. 
          Our enterprise-grade IoT platform helps you make data-driven decisions.
        </p>

        {/* CTA Buttons - transparent */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
            Get Started
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
       
        </div>

        {/* Stats - transparent */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-teal-400 mb-2">99.9%</div>
            <div className="text-sm text-gray-400">Uptime SLA</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-teal-400 mb-2">10M+</div>
            <div className="text-sm text-gray-400">Connected Devices</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-teal-400 mb-2">150+</div>
            <div className="text-sm text-gray-400">Countries</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;