
import * as THREE from "three";

const Card3d = ({
  texture,
  index,
  CARD_TOTAL,
  RADIUS,
  CARD_W,
  CARD_H,
  link,
}) => {
  const angle = (index / CARD_TOTAL) * Math.PI * 2;

  const x = RADIUS * Math.sin(angle);
  const z = RADIUS * Math.cos(angle);

  const handleClick = (event) => {
    event.stopPropagation();

    if (link) {
      window.open(link, "_blank", "noopener,noreferrer");
    }
  };

  const handlePointerOver = (event) => {
    event.stopPropagation();

    if (link) {
      document.body.style.cursor = "pointer";
    }
  };

  const handlePointerOut = () => {
    document.body.style.cursor = "auto";
  };

  return (
    <mesh
      position={[x, 0, z]}
      rotation={[0, angle, 0]}
      onClick={link ? handleClick : undefined}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      <planeGeometry args={[CARD_W, CARD_H]} />

      <meshBasicMaterial
        map={texture || null}
        color={texture ? "#ffffff" : "#292929"}
        side={THREE.DoubleSide}
        toneMapped={false}
      />
    </mesh>
  );
};

export default Card3d;
