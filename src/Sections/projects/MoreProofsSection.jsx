
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WORDS = ["You", "Need", "More", "Proof?"];

const MoreProofsSection = () => {
  const containerRef = useRef(null);
  const wordRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = wordRefs.current;

      // Initial states
      gsap.set(words, {
        opacity: 0,
        y: 50,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=300%",
          pin: true,
          scrub: 2,
          invalidateOnRefresh: true,
        },
      });

      words.forEach((word, index) => {
        tl.to(word, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
        });

        tl.to(word, {
          opacity: 0,
          y: -20,
          duration: 1,
          ease: "power2.in",
        });
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="More proof of my work"
      className="relative flex h-screen min-h-[500px] w-full items-center justify-center overflow-hidden bg-[#F55A00]"
    >
      <h2 className="sr-only">
        You need more proof?
      </h2>

      {WORDS.map((word, index) => (
        <span
          key={word}
          ref={(element) => {
            wordRefs.current[index] = element;
          }}
          aria-hidden="true"
          className={`
            absolute uppercase text-white Morganites
            leading-none
            ${word === "Proof?"
              ? "text-[31vh] md:text-[40vh] lg:text-[35vw]"
              : "text-[41vh] md:text-[40vh] lg:text-[35vw]"
            }
          `}
          style={{
            willChange: "transform, opacity",
          }}
        >
          {word}
        </span>
      ))}
    </section>
  );
};

export default MoreProofsSection;
