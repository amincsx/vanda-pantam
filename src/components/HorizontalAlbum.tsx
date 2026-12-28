"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import type { ReactNode } from 'react';

const images = [
  '2.webp',
  '3.webp',
  '4.webp',
  '5.webp',
  '6.webp',
  '7.webp',
  '8.webp',
  '9.webp'
];

export default function HorizontalAlbum({ children }: { children: ReactNode }) {
  const [isVisible, setIsVisible] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const isMobile = viewportWidth < 768;
  const albumTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Set initial viewport dimensions
    setViewportWidth(window.innerWidth);
    setViewportHeight(window.innerHeight);

    // Handle window resize
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
      setViewportHeight(window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    // Check if this is the first visit
    const hasVisited = localStorage.getItem('vanda-has-visited');

    if (hasVisited) {
      // Not first visit - show album immediately
      setIsVisible(true);
    } else {
      // First visit - show album after 500ms
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    // Automatic looping animation instead of scroll-based
    let animationFrameId: number | null = null;
    let startTime: number | null = null;
    const duration = 30000; // 30 seconds for full cycle

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;

      // Calculate progress (0 to 1 and back)
      const cycle = (elapsed % duration) / duration;
      const progress = (1 - Math.cos(cycle * Math.PI * 2)) * 0.5;

      if (albumTrackRef.current) {
        const trackWidth = images.length * (isMobile ? 300 : 600);
        const offset = -progress * Math.max(0, trackWidth - viewportWidth) * 0.7;
        albumTrackRef.current.style.transform = `translate3d(${offset}px, 0, 0)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    // Start animation when visible
    if (isVisible) {
      animationFrameId = requestAnimationFrame(animate);
    }

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isVisible, isMobile, viewportWidth]);

  // Display images in normal order
  const displayImages = [...images];

  return (
    <>
      {/* Ultra-light Album Section - Only scroll movement and borders */}
      <div
        dir="ltr"
        className={`relative z-20 overflow-visible transition-all duration-1000 ease-in-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0'
          }`}
        style={{
          position: isMobile ? 'relative' : 'absolute',
          left: isMobile ? 0 : '-540px',
          width: isMobile ? '100vw' : 'calc(100vw + 540px)',
          height: isMobile ? '160px' : '280px',
          marginTop: isMobile ? 'calc(50vh - 160px)' : undefined,
          top: isMobile ? undefined : (() => {
            const baseOffset = Math.min(viewportHeight * 0.1, 100);

            if (viewportWidth >= 3840) {
              return `calc(70vh - ${baseOffset}px)`;
            } else if (viewportWidth >= 2560) {
              return `calc(82vh - ${Math.min(baseOffset, 60)}px)`;
            } else if (viewportWidth >= 1920) {
              return 'calc(90vh - 50px)';
            }

            return 'calc(107vh - 40px)';
          })(),
        }}
      >
        {/* Outer container for borders */}
        <div dir="ltr" className={`relative w-full h-full ${isMobile ? 'overflow-hidden' : 'overflow-visible'}`}>
          {/* Album container with scroll-based movement */}
          <div
            ref={albumTrackRef}
            dir="ltr"
            className="absolute left-0 top-0 z-50 flex justify-start overflow-hidden"
            style={{
              width: `${images.length * (isMobile ? 300 : 600)}px`,
              height: isMobile ? '160px' : '280px',
              gap: '0px',
              padding: '0px',
              willChange: 'transform'
            }}
          >
            {displayImages.map((image, index) => (
              <div
                key={index}
                className="flex-shrink-0 relative"
                style={{
                  width: isMobile ? '300px' : '600px',
                  height: isMobile ? '160px' : '280px',
                  marginLeft: index > 0 ? '-2px' : '0px'
                }}
              >
                {/* Simple image without any effects */}
                <Image
                  src={`/${image}`}
                  alt={`تصویر آلبوم ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 300px, 600px"
                  priority={index < 2}
                  loading="eager"
                />
              </div>
            ))}
          </div>

          {/* Glass borders - positioned on outer container */}
          <div
            className="absolute left-0 right-0 z-50 pointer-events-none"
            style={{
              height: '7px',
              top: '0',
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 30%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0.1) 70%, transparent 100%)',
              backdropFilter: 'blur(5px)'
            }}
          />
          <div
            className="absolute left-0 right-0 z-50 pointer-events-none"
            style={{
              height: '7px',
              bottom: isMobile ? '0' : '-6px',
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 30%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.1) 70%, transparent 100%)',
              backdropFilter: 'blur(5px)'
            }}
          />
        </div>
        <div
          className="absolute bottom-full z-30 flex justify-center pb-25"
          style={{
            left: isMobile ? 0 : '540px',
            width: isMobile ? '100%' : '100vw'
          }}
        >
          {children}
        </div>
      </div>
    </>
  );
}
