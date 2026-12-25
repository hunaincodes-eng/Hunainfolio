
import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";

import MoreProofsSection from "./MoreProofsSection";
import Awards from "./Awards";
import Faqs from "../../Components/Ui/Common/Faqs";
import Textanimation from "../../Components/Ui/Textaniamtion";

// Lazy load Three.js Canvas and Projects Showcase
const ProjectsCanvas = lazy(() =>
  Promise.all([
    import("@react-three/fiber"),
    import("../projects/ProjectsShowcase"),

    

  ]).then(([{ Canvas }, { default: ProjectsShowcase }]) => ({
    default: ({ isMobile, isTablet }) => (
      <Canvas
        dpr={isMobile ? 1 : [1, 1.25]}
        camera={{
          position: [0, 0, 9],
          fov: isMobile ? 25 : isTablet ? 25 : 40,
        }}
      >
        <ProjectsShowcase />
      </Canvas>
    ),
  }))
);

const Projects = () => {
  const [loadCanvas, setLoadCanvas] = useState(false);

  const [screenWidth, setScreenWidth] = useState(1024);

  const canvasSectionRef = useRef(null);

  // Responsive screen handling
  useEffect(() => {
    const updateScreen = () => {
      setScreenWidth(window.innerWidth);
    };

    updateScreen();

    window.addEventListener("resize", updateScreen);

    return () => {
      window.removeEventListener("resize", updateScreen);
    };
  }, []);

  const isMobile = screenWidth < 768;

  const isTablet =
    screenWidth >= 768 && screenWidth < 1024;

  // Load Canvas near viewport
  useEffect(() => {
    const section = canvasSectionRef.current;

    if (!section || loadCanvas) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadCanvas(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "500px 0px",
        threshold: 0,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, [loadCanvas]);

  return (
    <section
      id="project"
      aria-label="Portfolio projects bg-red-500 and work collection"
      className="w-full mt-10 lg:mb-0 "
    >
      {/* Heading */}
      <div className="lg:px-30 mx-auto mb-[1vw]">

        <div
          className="flex items-center justify-center lg:mb-5 mb-4"
          role="heading"
          aria-level="2"
        >
          <Textanimation
            text="Work Collection"
            classname="Satoshis font-medium lg:text-[3vw] md:text-[6vw] text-3xl text-[#242627] lg:mb-2"
          />
        </div>

        <p className="Satoshis font-medium lg:text-[1.7vw] md:text-3xl text-sm text-center text-[#242627]">
          Explore my collection of dynamic and engaging UI
          animations crafted using ReactJS, GSAP ScrollTrigger,
          and Locomotive Scroll. From smooth transitions to
          interactive experiences, each project showcases
          my expertise in bringing static designs to life
          with creativity, precision, and seamless motion.
        </p>
      </div>

      {/* 3D Projects Showcase */}
      <div
        ref={canvasSectionRef}
        className="md:h-150 lg:pb-10 2xl:h-screen pb-7 lg:mt-10 mt-10 md:mt-10 md:pb-10 flex items-center justify-center w-full"
      >
        {loadCanvas && (
          <Suspense
            fallback={
              <div
                className="w-full h-full"
                aria-label="Loading 3D projects"
                role="status"
              />
            }
          >
            <ProjectsCanvas
              isMobile={isMobile}
              isTablet={isTablet}
            />
          </Suspense>
        )}
      </div>

      <MoreProofsSection />

      <Faqs />

      <Awards />

    </section>
  );
};

export default Projects;