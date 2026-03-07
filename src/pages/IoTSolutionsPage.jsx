import React, { useEffect, useState, useRef } from 'react';
import { 
  HeroSection, 
  BenefitsSection, 
  SolutionsSection, 
  UseCasesSection, 
  CTASection,
  FloatingElements 
} from '../components';

const IoTSolutionsPage = () => {
  const [showFloating, setShowFloating] = useState(true);
  const heroRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const handleScroll = () => {
      if (heroRef.current) {
        const heroRect = heroRef.current.getBoundingClientRect();
        const heroBottom = heroRect.bottom;
        
        // Show floating elements only when hero section is in view
        if (heroBottom > 0) {
          setShowFloating(true);
        } else {
          setShowFloating(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen text-white">
      {/* Floating Elements - Only visible in hero section, right side only */}
      {showFloating && (
        <div className="fixed inset-0 pointer-events-none z-10">
          <FloatingElements />
        </div>
      )}

      {/* Main Content */}
      <main className="relative z-20 pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero section with ref */}
          <div ref={heroRef}>
            <HeroSection />
          </div>
          <BenefitsSection />
          <SolutionsSection />
          <UseCasesSection />
          <CTASection />
        </div>
      </main>

      {/* Animation keyframes */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.8); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 0.2; }
          100% { transform: scale(0.8); opacity: 0.5; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .float { animation: float 6s ease-in-out infinite; }
        .pulse-ring { animation: pulse-ring 3s ease-in-out infinite; }
        .slide-up { animation: slideUp 0.8s ease forwards; }
        .fade-in { animation: fadeIn 1s ease forwards; }
      `}</style>
    </div>
  );
};

export default IoTSolutionsPage;