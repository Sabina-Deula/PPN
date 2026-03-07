import React from 'react';

const FloatingElements = () => {
  return (
    <div className="relative w-full h-full">
      {/* Floating elements pattern matching screenshot - all on RIGHT side */}
      {/* Middle right - AI Processing chip */}
      <div className="absolute top-1/3 right-[12%] float" style={{ animationDelay: '1s' }}>
        <div className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-blue-500/30 flex items-center gap-2">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
          </svg>
          <span className="text-xs font-medium text-blue-400">AI Processing</span>
        </div>
      </div>

      {/* Center right - IoT Solutions text */}
      <div className="absolute top-1/2 right-[13%] float" style={{ animationDelay: '2s' }}>
         <div className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-green-500/30 flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span className="text-xs font-medium text-green-400">Secure</span>
        </div>
      </div>

      {/* Lower middle - Cloud Sync */}
      <div className="absolute top-2/3 right-[10%] float" style={{ animationDelay: '1.5s' }}>
        <div className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-indigo-500/30 flex items-center gap-2">
          <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span className="text-xs font-medium text-indigo-400">Cloud Sync</span>
        </div>
      </div>


     

   
    </div>
  );
};

export default FloatingElements;