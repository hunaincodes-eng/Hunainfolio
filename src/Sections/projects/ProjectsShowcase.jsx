
import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
} from "react";

import * as THREE from "three";
import {
  useFrame,
  useThree,
} from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

import Card3d from "../../Components/Card3d";

const PROJECTS = [
  {
    type: "video",
    src: "/assets/Videos/commingsoon.mp4",
  },
  {
    type: "image",
    src: "/assets/images/Jeskojets.webp",
    link: "https://jetsofjets.vercel.app/",
  },
  {
    type: "image",
    src: "/assets/images/Klearmindtherapy.webp",
    link: "https://klearmind-sec-lives.vercel.app/",
  },
  {
    type: "image",
    src: "/assets/images/Tobacco.webp",
    link: "https://tabacco-awwwards-website-clone.vercel.app/",
  },
  {
    type: "image",
    src: "/assets/images/jobs.webp",
    link: "https://job-board-app-azure-alpha.vercel.app/",
  },
  {
    type: "image",
    src: "/assets/images/ochidesign.webp",
    link: "https://ochi-web-production.vercel.app/",
  },
  {
    type: "image",
    src: "/assets/images/Christmas.webp",
    link: "https://christmas-website-in-reactjs.vercel.app/",
  },
  {
    type: "image",
    src: "/assets/images/tictac.webp",
    link: "https://tic-tac-toe-game-azure-xi.vercel.app/",
  },
  {
    type: "image",
    src: "/assets/images/spacer.webp",
    link: "https://gabor-cyl3.vercel.app/",
  },
  {
    type: "image",
    src: "/assets/images/weather.webp",
    link: "https://weather-app-bay-two-4enjejutpd.vercel.app/",
  },
  {
    type: "image",
    src: "/assets/images/rejouices.webp",
    link: "https://www.rejouice.com/",
  },
  {
    type: "image",
    src: "/assets/images/twogoodco.webp",
    link: "https://furni-modern-interior-design-studio.vercel.app/",
  },
];

// Each image loads independently.
const ImageProjectCard = (props) => {
  const texture = useTexture(props.src);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
  }, [texture]);

  return <Card3d {...props} texture={texture} />;
};

const ProjectsShowcase = () => {
  const { size, gl } = useThree();

  const isMobile = size.width < 768;
  const isTablet = size.width >= 768 && size.width < 1024;
  const isExtraLarge = size.width >= 1536;

  const CARD_H = isMobile
    ? 1.5
    : isTablet
      ? 1.4
      : isExtraLarge
        ? 1.7
        : 1.6;

  const CARD_W = isMobile
    ? 2.0
    : isTablet
      ? 1.9
      : 2.2;

  const RADIUS = isMobile
    ? 4.3
    : isTablet
      ? 4.0
      : isExtraLarge
        ? 4.4
        : 4.3;

  const CARD_TOTAL = PROJECTS.length;

  const groupRef = useRef(null);

  const currentRotationRef = useRef(0);
  const targetRotationRef = useRef(0);

  const scrollSpeedRef = useRef(0);
  const targetScrollSpeedRef = useRef(0);

  const mouseMoveRef = useRef({ x: 0, z: 0 });
  const targetMouseMoveRef = useRef({ x: 0, z: 0 });

  // Video texture
  const videoTexture = useMemo(() => {
    const video = document.createElement("video");

    video.crossOrigin = "anonymous";
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = "none";

    const texture = new THREE.VideoTexture(video);
    texture.colorSpace = THREE.SRGBColorSpace;

    return texture;
  }, []);

  useEffect(() => {
    const video = videoTexture.image;

    const handleLoadedData = () => {
      video.play().catch(() => {});
    };

    video.addEventListener("loadeddata", handleLoadedData);

    video.src = PROJECTS[0].src;
    video.load();

    return () => {
      video.removeEventListener("loadeddata", handleLoadedData);

      video.pause();
      video.removeAttribute("src");
      video.load();

      videoTexture.dispose();
    };
  }, [videoTexture]);

  // Drag interaction
  useEffect(() => {
    const canvas = gl.domElement;

    let isDragging = false;
    let previousX = 0;
    let activePointerId = null;

    const handlePointerDown = (event) => {
      isDragging = true;
      previousX = event.clientX;
      activePointerId = event.pointerId;

      canvas.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event) => {
      if (!isDragging) return;

      const deltaX = event.clientX - previousX;
      previousX = event.clientX;

      targetRotationRef.current += deltaX * 0.01;
      targetScrollSpeedRef.current += deltaX * 0.01;
    };

    const handlePointerUp = (event) => {
      if (
        activePointerId !== null &&
        event.pointerId !== activePointerId
      ) return;

      isDragging = false;
      activePointerId = null;
    };

    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointercancel", handlePointerUp);
    canvas.addEventListener("lostpointercapture", handlePointerUp);

    return () => {
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerup", handlePointerUp);
      canvas.removeEventListener("pointercancel", handlePointerUp);
      canvas.removeEventListener("lostpointercapture", handlePointerUp);

      if (
        activePointerId !== null &&
        canvas.hasPointerCapture(activePointerId)
      ) {
        canvas.releasePointerCapture(activePointerId);
      }
    };
  }, [gl]);

  // Desktop mouse movement
  useEffect(() => {
    if (size.width < 1024) {
      targetMouseMoveRef.current.x = 0;
      targetMouseMoveRef.current.z = 0;
      return;
    }

    const handleMouseMove = (event) => {
      targetMouseMoveRef.current.x =
        event.clientX / window.innerWidth - 0.3;

      targetMouseMoveRef.current.z =
        (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [size.width]);

  // Animation
  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const damping = 1 - Math.exp(-4 * delta);

    currentRotationRef.current = THREE.MathUtils.lerp(
      currentRotationRef.current,
      targetRotationRef.current,
      damping
    );

    scrollSpeedRef.current = THREE.MathUtils.lerp(
      scrollSpeedRef.current,
      targetScrollSpeedRef.current,
      damping
    );

    mouseMoveRef.current.x = THREE.MathUtils.lerp(
      mouseMoveRef.current.x,
      targetMouseMoveRef.current.x,
      damping
    );

    mouseMoveRef.current.z = THREE.MathUtils.lerp(
      mouseMoveRef.current.z,
      targetMouseMoveRef.current.z,
      damping
    );

    groupRef.current.rotation.y = currentRotationRef.current;
    groupRef.current.rotation.x = -mouseMoveRef.current.x * 0.3;
    groupRef.current.rotation.z = -mouseMoveRef.current.z * 0.05;

    targetScrollSpeedRef.current *= Math.exp(-5 * delta);
  });

  return (
    <group ref={groupRef}>
      {PROJECTS.map((project, index) => {
        const cardProps = {
          key: project.src,
          index,
          CARD_TOTAL,
          RADIUS,
          CARD_W,
          CARD_H,
          link: project.link,
        };

        if (project.type === "video") {
          return (
            <Card3d
              {...cardProps}
              texture={videoTexture}
            />
          );
        }

        return (
          <Suspense
            key={project.src}
            fallback={<Card3d {...cardProps} texture={null} />}
          >
            <ImageProjectCard
              {...cardProps}
              src={project.src}
            />
          </Suspense>
        );
      })}
    </group>
  );
};

export default ProjectsShowcase;
