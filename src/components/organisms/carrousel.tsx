import React, { useEffect, useMemo, useState } from "react";

interface CarouselProps {
  images: string[];
  intervalMs?: number;
}

const Carousel: React.FC<CarouselProps> = ({ images, intervalMs = 4000 }) => {
  const hasMultipleImages = images.length > 1;
  const slides = useMemo(() => {
    if (!hasMultipleImages) {
      return images;
    }
    const first = images[0];
    const last = images[images.length - 1];
    return [last, ...images, first];
  }, [images, hasMultipleImages]);

  const [currentIndex, setCurrentIndex] = useState(hasMultipleImages ? 1 : 0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const actualIndex = hasMultipleImages
    ? (currentIndex - 1 + images.length) % images.length
    : currentIndex;

  useEffect(() => {
    if (!hasMultipleImages) {
      setCurrentIndex(0);
      return;
    }
    setCurrentIndex(1);
  }, [hasMultipleImages]);

  useEffect(() => {
    if (!hasMultipleImages) {
      return;
    }

    const timer = setInterval(() => {
      if (!isPaused) {
        handleNext();
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [hasMultipleImages, isPaused, intervalMs]);

  useEffect(() => {
    if (transitionEnabled) {
      return;
    }

    const id = requestAnimationFrame(() => {
      setTransitionEnabled(true);
    });

    return () => cancelAnimationFrame(id);
  }, [transitionEnabled]);

  const handleNext = () => {
    if (!hasMultipleImages) {
      return;
    }
    setTransitionEnabled(true);
    setCurrentIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (!hasMultipleImages) {
      return;
    }
    setTransitionEnabled(true);
    setCurrentIndex((prev) => prev - 1);
  };

  const handleDotClick = (index: number) => {
    if (!hasMultipleImages) {
      setCurrentIndex(index);
      return;
    }
    setTransitionEnabled(true);
    setCurrentIndex(index + 1);
  };

  const handleTransitionEnd = () => {
    if (!hasMultipleImages) {
      return;
    }

    if (currentIndex === slides.length - 1) {
      setTransitionEnabled(false);
      setCurrentIndex(1);
    } else if (currentIndex === 0) {
      setTransitionEnabled(false);
      setCurrentIndex(slides.length - 2);
    }
  };

  if (!images.length) {
    return null;
  }

  return (
    <div
      className="relative w-full h-[86vh] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className={`flex ${
          transitionEnabled ? "transition-transform duration-700 ease-in-out" : ""
        }`}
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {slides.map((image, index) => (
          <img
            key={`${image}-${index}`}
            src={image}
            alt={`Slide ${index}`}
            className="w-full h-full object-cover object-center flex-shrink-0"
            draggable={false}
          />
        ))}
      </div>

      {hasMultipleImages && (
        <>

          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
            {images.map((_, index) => (
              <button
                key={`dot-${index}`}
                type="button"
                onClick={() => handleDotClick(index)}
                className={`h-1 rounded-md transition ${
                  index === actualIndex ? "bg-orange-500 w-6" : "bg-white/50 hover:brightness-200 cursor-pointer w-3"
                }`}
                aria-label={`Ir a la diapositiva ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Carousel;