
import { useMemo } from "react";
import * as THREE from "three";

const Card3d = ({
  texture,
  index,
  CARD_TOTAL,
  RADIUS,
  CARD_W,
  CARD_H,
  scrollspeedref,
  link,
}) => {
  // Card angle
  const angle = (index / CARD_TOTAL) * Math.PI * 2;

  // Card position
  const position = useMemo(() => {
    const x = RADIUS * Math.sin(angle);
    const z = RADIUS * Math.cos(angle);

    return [x, 0, z];
  }, [angle, RADIUS]);

  // Open project
  const handleClick = (event) => {
    event.stopPropagation();

    if (link) {
      window.open(link, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <mesh
      position={position}
      rotation={[0, angle, 0]}
      onClick={link ? handleClick : undefined}
      onPointerOver={() => {
        if (link) document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <planeGeometry args={[CARD_W, CARD_H, 1, 1]} />

      <meshBasicMaterial
        map={texture}
        side={THREE.DoubleSide}
        toneMapped={false}
      />
    </mesh>
  );
};

export default Card3d;
