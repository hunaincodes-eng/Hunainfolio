
import { useEffect, useRef } from "react";
import { Renderer, Transform, Vec3, Color, Polyline } from "ogl";

const DEFAULT_COLORS = ["blue"];
const DEFAULT_BACKGROUND = [0, 0, 0, 0];

const Mousemove = ({
  colors = DEFAULT_COLORS,
  baseSpring = 0.12,
  baseFriction = 0.88,
  baseThickness = 25,
  offsetFactor = 0.05,
  pointCount = 40,
  speedMultiplier = 0.85,
  enableFade = false,
  enableShaderEffect = false,
  effectAmplitude = 2,
  backgroundColor = DEFAULT_BACKGROUND,
}) => {
  const containerRef = useRef(null);

  // Stable dependency values for array props
  const colorsKey = colors.join("|");
  const backgroundKey = backgroundColor.join("|");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId = null;
    let disposed = false;

    const renderer = new Renderer({
      dpr: Math.min(window.devicePixelRatio || 1, 1.5),
      alpha: true,
      antialias: false,
    });

    const gl = renderer.gl;

    gl.clearColor(
      backgroundColor[0],
      backgroundColor[1],
      backgroundColor[2],
      backgroundColor[3]
    );

    Object.assign(gl.canvas.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      pointerEvents: "none",
    });

    container.appendChild(gl.canvas);

    const scene = new Transform();
    const lines = [];
    const mouse = new Vec3();
    const temp = new Vec3();

    const vertex = `
      precision highp float;

      attribute vec3 position;
      attribute vec3 next;
      attribute vec3 prev;
      attribute vec2 uv;
      attribute float side;

      uniform vec2 uResolution;
      uniform float uDPR;
      uniform float uThickness;
      uniform float uTime;
      uniform float uEnableShaderEffect;
      uniform float uEffectAmplitude;

      varying vec2 vUV;

      vec4 getPosition() {
        vec4 current = vec4(position, 1.0);

        vec2 aspect = vec2(
          uResolution.x / uResolution.y,
          1.0
        );

        vec2 nextScreen = next.xy * aspect;
        vec2 prevScreen = prev.xy * aspect;

        vec2 tangent = normalize(nextScreen - prevScreen);
        vec2 normal = vec2(-tangent.y, tangent.x);

        normal /= aspect;

        normal *= mix(
          1.0,
          0.1,
          pow(abs(uv.y - 0.5) * 2.0, 2.0)
        );

        float dist = length(nextScreen - prevScreen);
        normal *= smoothstep(0.0, 0.02, dist);

        float pixelWidth = current.w / (uResolution.y / uDPR);

        normal *= pixelWidth * uThickness;

        current.xy -= normal * side;

        if (uEnableShaderEffect > 0.5) {
          current.xy += normal *
            sin(uTime + current.x * 10.0) *
            uEffectAmplitude;
        }

        return current;
      }

      void main() {
        vUV = uv;
        gl_Position = getPosition();
      }
    `;

    const fragment = `
      precision highp float;

      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uEnableFade;

      varying vec2 vUV;

      void main() {
        float fade = 1.0;

        if (uEnableFade > 0.5) {
          fade = 1.0 - smoothstep(0.0, 1.0, vUV.y);
        }

        gl_FragColor = vec4(uColor, uOpacity * fade);
      }
    `;

    // Create lines
    const center = (colors.length - 1) / 2;

    colors.forEach((color, index) => {
      const points = Array.from(
        { length: pointCount },
        () => new Vec3()
      );

      const line = {
        spring: baseSpring + (Math.random() - 0.5) * 0.02,
        friction: baseFriction,
        mouseVelocity: new Vec3(),
        mouseOffset: new Vec3(
          (index - center) * offsetFactor,
          0,
          0
        ),
        points,
      };

      line.polyline = new Polyline(gl, {
        points,
        vertex,
        fragment,
        uniforms: {
          uColor: { value: new Color(color) },
          uThickness: { value: baseThickness },
          uOpacity: { value: 1 },
          uTime: { value: 0 },
          uEnableShaderEffect: {
            value: enableShaderEffect ? 1 : 0,
          },
          uEffectAmplitude: {
            value: effectAmplitude,
          },
          uEnableFade: {
            value: enableFade ? 1 : 0,
          },
        },
      });

      line.polyline.mesh.setParent(scene);
      lines.push(line);
    });

    // Render one frame when needed
    const renderOnce = () => {
      if (!disposed) {
        renderer.render({ scene });
      }
    };

    // Resize
    const resize = () => {
      if (disposed) return;

      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      renderer.setSize(width, height);

      lines.forEach((line) => {
        line.polyline.resize();
      });

      renderOnce();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    resize();

    // Animation scheduler
    const requestFrame = () => {
      if (rafId === null && !disposed && !document.hidden) {
        rafId = requestAnimationFrame(update);
      }
    };

    // Mouse tracking
    const updateMouse = (event) => {
      const rect = container.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      mouse.set(
        x * 2 - 1,
        -y * 2 + 1,
        0
      );

      requestFrame();
    };

    window.addEventListener("pointermove", updateMouse, {
      passive: true,
    });

    // Animation loop
    const update = (time) => {
      rafId = null;

      if (disposed || document.hidden) return;

      let isMoving = false;

      lines.forEach((line) => {
        temp
          .copy(mouse)
          .add(line.mouseOffset)
          .sub(line.points[0])
          .multiply(line.spring);

        line.mouseVelocity
          .add(temp)
          .multiply(line.friction);

        line.points[0].add(line.mouseVelocity);

        for (let i = 1; i < line.points.length; i++) {
          line.points[i].lerp(
            line.points[i - 1],
            speedMultiplier
          );
        }

        // Check whether the trail still needs animation
        if (line.mouseVelocity.len() > 0.0001) {
          isMoving = true;
        }

        for (let i = 1; i < line.points.length; i++) {
          if (
            line.points[i].distance(line.points[i - 1]) > 0.0001
          ) {
            isMoving = true;
            break;
          }
        }

        line.polyline.mesh.program.uniforms.uTime.value =
          time * 0.001;

        line.polyline.updateGeometry();
      });

      renderOnce();

      // Continue only while the trail is moving
      if (isMoving) {
        requestFrame();
      }
    };

    // Pause when browser tab is hidden
    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    // Cleanup
    return () => {
      disposed = true;

      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }

      window.removeEventListener("pointermove", updateMouse);
      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

      resizeObserver.disconnect();

      lines.forEach((line) => {
        line.polyline.mesh.setParent(null);
      });

      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
    };
  }, [
    colorsKey,
    backgroundKey,
    baseSpring,
    baseFriction,
    baseThickness,
    offsetFactor,
    pointCount,
    speedMultiplier,
    enableFade,
    enableShaderEffect,
    effectAmplitude,
  ]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    />
  );
};

export default Mousemove;
