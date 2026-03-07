// components/VideoBackground.jsx
import React, { useState, useRef } from 'react';
import BG from '../assets/bg.mp4'; // Adjust path as needed

const VideoBackground = ({ 
  opacity = 75, // 75 = bg-black/75 in Tailwind
  posterImage = "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1974&auto=format&fit=crop",
  showLoader = true,
  className = "",
  children // Optional: for any content you want to overlay
}) => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef(null);

  return (
    <div className={`fixed inset-0 z-0 overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute w-full h-full object-cover"
        onLoadedData={() => setIsVideoLoaded(true)}
        poster={posterImage}
      >
        <source src={BG} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Darker Overlay - opacity based on prop */}
      <div className={`absolute inset-0 bg-black/${opacity}`}></div>
      
      {/* Optional Loader */}
      {showLoader && !isVideoLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white">Loading...</div>
        </div>
      )}
      
      {/* Optional children (content inside video background) */}
      {children}
    </div>
  );
};

export default VideoBackground;