"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function TopBgVideo() {
  const [showFreezeImage, setShowFreezeImage] = useState(false);
  const [isFreezeImageLoaded, setIsFreezeImageLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const objectFit = isMobile || isLargeScreen ? 'cover' : 'none';
  const isFreezeImageVisible = showFreezeImage && isFreezeImageLoaded;

  useEffect(() => {
    // Check mobile viewport and large screen
    const checkMobile = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsLargeScreen(width >= 1800);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <div className="w-full flex justify-start 3xl:justify-center relative">
      {/* Video container with mask */}
      <div
        className="relative z-10"
        style={{
          maskImage: 'linear-gradient(to bottom, black 0%, black 60%,  rgba(0,0,0,0.1) 70%,transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 60%, rgba(0, 0, 0, 0.94) 70%,transparent 100%)'
        }}
      >
        <video
          className={`transition-opacity duration-[1200ms] ease-in-out ${isFreezeImageVisible ? 'opacity-0' : 'opacity-100'}`}
          style={{
            objectFit,
            objectPosition: 'center',
            width: isLargeScreen ? '100vw' : 'auto',
            height: isLargeScreen ? '60vh' : 'auto',
            maxHeight: isMobile ? '60vh' : (isLargeScreen ? '60vh' : 'auto'),
            aspectRatio: isMobile ? '16/9' : 'auto',
          }}
          muted
          playsInline
          autoPlay
          loop={false}
          controls={false}
          preload="none"
          poster="/1080 pic.jpg"
          onError={() => setShowFreezeImage(true)}
          onEnded={() => {
            setShowFreezeImage(true);
          }}
        >
          <source src="/topbg.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Freeze frame loads while the video plays to avoid a delayed handoff. */}
        <Image
          src="/1080 pic.jpg"
          alt="Freeze frame"
          fill
          priority
          onLoad={() => setIsFreezeImageLoaded(true)}
          className={`transition-opacity duration-[1200ms] ease-in-out ${isFreezeImageVisible ? 'opacity-100' : 'opacity-0'}`}
          style={{
            objectFit,
            objectPosition: 'center',
            transform: 'scale(1.12)'
          }}
          sizes="100vw"
        />

        {/* Blur overlay for bottom transition area only */}
        <div
          className="absolute bottom-0 left-0 w-full pointer-events-none"
          style={{
            height: '5%',
            backdropFilter: 'blur(3px)',
            WebkitBackdropFilter: 'blur(3px)',
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 100%)'
          }}
        />
      </div>
    </div>
  );
}
