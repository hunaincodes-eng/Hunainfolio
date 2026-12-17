
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import chilliwaling from "../../public/assets/Videos/Chilliman.webm";

gsap.registerPlugin(ScrollTrigger);

const Chilli = () => {
  const sectionRef = useRef(null);
  const animationRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const animation = animationRef.current;
    const video = videoRef.current;

    if (!section || !animation) return;

    const ctx = gsap.context(() => {
      // Initial state
      gsap.set(section, {
        autoAlpha: 0,
      });

      gsap.set(animation, {
        xPercent: 120,
        rotation: 0,
      });

      // Entrance animation
      const entrance = gsap.timeline({
        delay: 2,
      });

      entrance.to(section, {
        autoAlpha: 1,
        duration: 0.5,
        ease: "power2.out",
      });

      entrance.to(
        animation,
        {
          xPercent: 0,
          duration: 3,
          ease: "power2.out",
        },
        "<"
      );

      // Scroll animation
      gsap.timeline({
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 3,
          invalidateOnRefresh: true,
        },
      })
        .to(animation, {
          xPercent: -120,
          rotation: 0,
          ease: "none",
        })
        .to(animation, {
          xPercent: 0,
          rotation: 370,
          ease: "none",
        });
    }, section);

    return () => {
      ctx.revert();

      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 right-0 z-[9999] flex h-[25vh] w-[7%] items-end justify-end overflow-visible opacity-0 sm:w-[10%] md:h-[20vh] md:w-[14%]"
    >
      <div
        ref={animationRef}
        className="h-full w-full"
      >
        <video
          ref={videoRef}
          src={chilliwaling}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          className="h-full w-full object-contain mix-blend-multiply"
        />
      </div>
    </section>
  );
};

export default Chilli;
