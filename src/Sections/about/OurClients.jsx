import React, { useEffect, useRef } from "react";
import Textanimation from "../../Components/Ui/Textaniamtion";
import gsap from "gsap";

const OurClients = () => {
  const trackRef = useRef(null);
  const isDragging = useRef(false);
  const lastX = useRef(0);
  const currentX = useRef(0);
  const targetX = useRef(0);

const cards = [
  {
    name: "John",
    description: "Amazing experience working together. The quality and attention to detail were excellent.",
    style: "-translate-y-12 rotate-3 bg-orange-600 border-2 film-grain",
  },
  {
    name: "Samuel",
    description: "Absolutely loved the final result. Every detail felt thoughtful, polished and professionally executed.",

    style: "translate-y-14 -rotate-7 border bg-gray-100",
  },
  {
    name: "Usman Khan",
    description: "The creativity was beyond expectations. They transformed our vision into something truly remarkable.",

    style: "-translate-y-12 rotate-3 bg-orange-600 border-2 film-grain",
    },
    {
    name: "Murtaza",
    description: "A seamless experience from start to finish. Exceptional design, smooth communication and great results.",
    style: "translate-y-12 rotate-9 border-1",
  },


];
  const allCards = [...cards, ...cards];

  const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

  useEffect(() => {

    const track = trackRef.current;
    if (!track) return;

    const ticker = () => {
      const distance = track.scrollWidth / 2;
      if (!distance) return;

      if (!isDragging.current) {
        targetX.current += 1.0;
      }

      // Smooth interpolation
      currentX.current += (targetX.current - currentX.current) * 0.14;

      // Reset both values together
      if (currentX.current >= distance) {
        currentX.current -= distance;
        targetX.current -= distance;
      }

      if (currentX.current < 0) {
        currentX.current += distance;
        targetX.current += distance;
      }

      track.scrollLeft = currentX.current;
    };

    
    if (prefersReducedMotion.matches) return;

    gsap.ticker.add(ticker);

    return () => {
      gsap.ticker.remove(ticker);
    };
  }, []);

  // Mouse down
  const handlePointerDown = (e) => {
    if (e.pointerType === "touch" || e.button !== 0) return;

    const track = trackRef.current;
    if (!track) return;

    isDragging.current = true;
    lastX.current = e.clientX;

    track.setPointerCapture(e.pointerId);
    track.style.cursor = "grabbing";
  };

  // Mouse move
  const handlePointerMove = (e) => {
    if (!isDragging.current) return;

    const distance = e.clientX - lastX.current;

    targetX.current -= distance;

    lastX.current = e.clientX;
  };

  // Mouse release
  const handlePointerUp = () => {
    if (!isDragging.current) return;

    isDragging.current = false;

    if (trackRef.current) {
      trackRef.current.style.cursor = "grab";
    }
  };

  return (
<section className="w-full mt-3 ">
      <Textanimation
        text="Kinds word from clients"
        classname="Satoshi w-full font-medium lg:text-3xl xl:text-3xl text-2xl md:text-3xl text-center mt-7"
      />

      <div className="cardsection relative mt-8 flex justify-start items-center lg:gap-8 h-full w-full">
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onLostPointerCapture={handlePointerUp}
          style={{
            cursor: "grab",
            userSelect: "none",
            scrollbarWidth: "none",
            touchAction: "pan-y",
          }}
          className="lg:py-23 py-13 lg:pb-30 pb-19 sm:pb-23  px-5 w-full flex gap-6 overflow-x-auto overflow-y-hidden justify-start items-center"
        >
          {/* Duplicate Cards */}

         
{allCards.map((client, index) => (
  <div
    key={index}
    className={`relative shadow-[7px_12px_0px_0px_rgba(0,0,0,0.8)]  overflow-hidden py-5 pb-6 xl:max-w-[26%] lg:max-w-[36%] max-w-[74%] sm:max-w-[47%] md:max-w-[39%] 2xl:max-w-[21%]   shrink-0 rounded-3xl  p-4 gap-7 flex flex-col justify-between ${client.style}`}
  >
        <div>
      <h3 className="Lost text-lg">
        {client.name}
      </h3>

      <p className="text-sm opacity-60">
        Client
      </p>
    </div>
    <p className="lg:text-lg text-sm  actay">
      "{client.description}"
    </p> 


  </div>
))}

        </div>
      </div>
    </section>
  );
};

export default OurClients;
