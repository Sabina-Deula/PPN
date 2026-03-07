import React from 'react';
import { Icon } from '../utils/iconMapper';
import { getFullWhatsappUrl } from '../data/appdata';

const CTASection = () => {
  return (
    <section className="relative py-20">
      <div className="relative bg-gradient-to-r from-teal-500/20 via-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-2xl p-12 border border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(0deg,transparent,black)]"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Join thousands of companies already using our IoT platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <button 
                       onClick={() => window.open(getFullWhatsappUrl(), '_blank')}
                       className="w-40 mt-3 bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white text-xs font-medium py-2 px-3 rounded-full transition-all duration-300 flex items-center justify-center space-x-1 hover:scale-[1.02]"
                     >
                       <Icon name="messageCircle" className="h-5 w-5" />
                       <span className='text-lg'>Contact Sales</span>
                     </button>
                  </div>
          <p className="text-sm text-gray-400 mt-6">
             24/7 support
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;