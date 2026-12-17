
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { CiLinkedin } from "react-icons/ci";
import { FaInstagram, FaGithub } from "react-icons/fa";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LETTERS = ["H", "u", "n", "a", "i", "n"];

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-hunain-khan/",
    icon: CiLinkedin,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/muhammd_hunain_khan/",
    icon: FaInstagram,
  },
  {
    name: "GitHub",
    href: "https://github.com/hunaincodes-eng/",
    icon: FaGithub,
  },
];

const Footer = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray(".footer-letter");

      gsap.fromTo(
        letters,
        {
          yPercent: -110,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 2,
          stagger: 0.23,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            markers:true,
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="h-fit w-full lg:px-3">
      <div className="mb-10 grid w-full grid-cols-1 gap-8 px-1 py-3 md:grid-cols-2 lg:px-4">

        {/* Contact Content */}
        <div className="flex h-full w-full flex-col items-start justify-center gap-8 lg:gap-12">

          <h2 className="actay text-xl leading-7 md:text-lg md:leading-6 2xl:text-[1.5vw] 2xl:leading-9">
            "Have an idea? Let's turn it
            <br />
            into an experience your audience won't forget."
          </h2>

          <div className="flex w-full items-center justify-start gap-3 py-5">
            <a
              href="https://wa.me/923252991455?text=Hello%20Hunain"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer rounded-full border px-3 py-2 text-sm normal-case tracking-tight transition-all duration-500 hover:bg-black hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 md:px-6 lg:px-6 lg:py-1 2xl:text-lg"
            >
              Book a call
            </a>

            <a
              href="mailto:huniiali1122@gmail.com"
              className="cursor-pointer rounded-full border px-3 py-2 text-sm normal-case tracking-tight transition-all duration-500 hover:bg-black hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 md:px-6 lg:px-6 lg:py-1 2xl:text-lg"
            >
              Drop us email
            </a>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex h-full w-full items-start justify-start gap-3 text-2xl md:justify-end md:text-2xl 2xl:text-3xl">
          {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full transition-transform duration-300 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <Icon aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      {/* Animated Name */}
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden"
        aria-label="Hunain"
      >
        <div aria-hidden="true" className="flex w-full">
          {LETTERS.map((letter, index) => (
            <span
              key={`${letter}-${index}`}
              className="Kind footer-letter inline-block text-[25.9vw] uppercase leading-[0.99] tracking-tight md:text-[26vw] lg:text-[25.7vw] xl:text-[25.9vw]"
            >
              {letter}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;