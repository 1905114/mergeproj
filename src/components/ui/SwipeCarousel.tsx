"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface SwipeCarouselProps {
  images?: string[];
  children?: React.ReactNode[];
  autoPlay?: boolean;
  interval?: number;
  className?: string;
  onSlideChange?: (index: number) => void;
  heightClassName?: string;
}

const SwipeCarousel: React.FC<SwipeCarouselProps> = ({
  images,
  children,
  autoPlay = true,
  interval = 5000,
  className,
  onSlideChange,
  heightClassName = "h-full",
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [startX, setStartX] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [totalDragDist, setTotalDragDist] = useState(0);

  const [isHovered, setIsHovered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const DRAG_START_THRESHOLD = 20;   // must move this much to start dragging
  const SLIDE_TRIGGER_THRESHOLD = 80; // must move this much to change slide

  const slidesCount = children
    ? children.length
    : images
      ? images.length
      : 0;

  // ---------------- SLIDE CONTROL ----------------
  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      onSlideChange?.(index);
      setTimeout(() => setIsAnimating(false), 350);
    },
    [isAnimating, onSlideChange]
  );

  const nextSlide = useCallback(() => {
    if (slidesCount <= 1) return;
    goToSlide((currentIndex + 1) % slidesCount);
  }, [currentIndex, slidesCount, goToSlide]);

  const prevSlide = useCallback(() => {
    if (slidesCount <= 1) return;
    goToSlide((currentIndex - 1 + slidesCount) % slidesCount);
  }, [currentIndex, slidesCount, goToSlide]);

  // ---------------- AUTOPLAY ----------------
  useEffect(() => {
    if (!autoPlay || isDragging || isHovered || slidesCount <= 1) return;
    const timer = setInterval(nextSlide, interval);
    return () => clearInterval(timer);
  }, [autoPlay, isDragging, isHovered, nextSlide, interval, slidesCount]);

  // ---------------- DRAG LOGIC ----------------
  const handleStart = (clientX: number) => {
    if (isAnimating || slidesCount <= 1) return;
    setStartX(clientX);
    setDragOffset(0);
    setIsDragging(false);
    setTotalDragDist(0);
  };

  const handleMove = (clientX: number | undefined) => {
    if (startX === null || clientX === undefined) return;

    const deltaX = clientX - startX;

    // Only start dragging after intentional movement
    if (!isDragging) {
      if (Math.abs(deltaX) > DRAG_START_THRESHOLD) {
        setIsDragging(true);
      } else {
        return;
      }
    }

    // Add slight resistance (premium feel)
    const resistance = 0.85;
    const adjustedDelta = deltaX * resistance;

    setDragOffset(adjustedDelta);
    setTotalDragDist(Math.abs(deltaX));
  };

  const handleEnd = () => {
    if (startX === null) return;

    if (Math.abs(dragOffset) > SLIDE_TRIGGER_THRESHOLD) {
      if (dragOffset < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }

    setStartX(null);
    setDragOffset(0);
    setIsDragging(false);
  };

  // Prevent click if user dragged
  const handleClickCapture = (e: React.MouseEvent) => {
    if (totalDragDist > 25) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  
  if (slidesCount === 0) return null;

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing",
        heightClassName,
        className
      )}
      onMouseDown={(e) => handleStart(e.clientX)}
      onMouseMove={(e) => handleMove(e.clientX)}
      onMouseUp={handleEnd}
      onMouseLeave={() => {
        setIsHovered(false);
        handleEnd();
      }}
      onTouchStart={(e) => handleStart(e.touches[0].clientX)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      onTouchEnd={handleEnd}
      onMouseEnter={() => setIsHovered(true)}
      onClickCapture={handleClickCapture}
    >
      {/* Slides */}
      <div
        className={cn(
          "flex w-full min-h-full",
          !isDragging && "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        )}
        style={{
          transform: `translateX(calc(-${currentIndex * 100}% + ${dragOffset}px))`,
        }}
      >
        {children
          ? children.map((child, idx) => (
            <div
              key={idx}
              className="relative flex-shrink-0 w-full min-h-full"
            >
              {child}
            </div>
          ))
          : images?.map((src, index) => (
            <div
              key={index}
              className="relative flex-shrink-0 w-full min-h-full"
            >
              <Image
                src={src}
                alt={`Slide ${index + 1}`}
                fill
                sizes="100vw"
                priority={index === 0}
                className="object-cover"
                draggable={false}
              />
            </div>
          ))}
      </div>

      {/* Dots */}
      {slidesCount > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-50">
          {Array.from({ length: slidesCount }).map((_, index) => (
            <button
              key={index}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                goToSlide(index);
              }}
              className="p-1"
            >
              <span
                className={cn(
                  "block w-2.5 h-2.5 rounded-full transition-all duration-300",
                  currentIndex === index
                    ? "bg-[#FFD541] scale-125 shadow-lg"
                    : "bg-white/40"
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SwipeCarousel;