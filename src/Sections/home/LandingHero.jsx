
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const LandingHero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const modelRef = useRef(null);

  // Load 3D viewer only when the model area approaches viewport
  useEffect(() => {
    const element = modelRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: "200px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Dynamically load Google Model Viewer
  useEffect(() => {
    if (!isVisible) return;

    import("@google/model-viewer").catch((error) => {
      console.error("Model viewer loading failed:", error);
    });
  }, [isVisible]);

  return (
    <div className="min-h-full lg:mb-3 mb-15 w-full flex items-center justify-start flex-col">

      <div className="h-full w-full gap-1 flex items-center justify-start flex-col">

        <h1 className="Fontspring uppercase lg:text-5xl xl:text-6xl text-4xl md:text-6xl 2xl:text-7xl">
          Hi I’am Muhammad Hunain
        </h1>

        <h4 className="ActayCondensed lg:text-2xl xl:text-[1.6vw] text-sm md:text-2xl">
          Your product hunain and developer partner!
        </h4>

      </div>

      <div className="h-full lg:mt-4 xl:mt-0 mt-15 md:mt-14 w-full">

        <div className="Akrobat h-full w-full relative flex gap-20">

          {[
            "Front-end reactjs developer",
            "Front-end reactjs developer",
            "Front-end reactjs developer",
          ].map((elem, index) => (
            <motion.div
              key={index}
              className="Akrobat inline-block whitespace-nowrap pr-3 text-[19vw] md:text-[24vw] text-[#343539]"
              initial={{ x: "15%" }}
              animate={{ x: "-100%" }}
              transition={{
                ease: "linear",
                repeat: Infinity,
                duration: 90,
              }}
            >
              <h1>{elem}</h1>
            </motion.div>
          ))}

          <div className="h-full flex items-center justify-center z-1 absolute top-0 left-0 w-full">

            <div
              className="Modelview w-full flex justify-center h-50 md:h-84 lg:h-100 xl:h-98 2xl:h-107"
              ref={modelRef}
            >

              {isVisible && (
                <model-viewer
                  src="/model/cube.glb"
                  alt="3D Cube"
                  className="lg:w-100 lg:h-100 xl:w-98 xl:h-98 w-80 h-50 md:w-84 md:h-84 2xl:w-107 2xl:h-107"
                  auto-rotate
                  camera-controls
                  disable-zoom
                  loading="lazy"
                />
              )}

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default LandingHero;
