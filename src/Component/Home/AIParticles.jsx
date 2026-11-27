import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

export default function AIParticles() {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      init={particlesInit}
      style={{ position: "absolute", width: "100%", height: "100%" }}
      options={{
        fullScreen: { enable: false },
        fpsLimit: 60,
        detectRetina: true,
        background: { color: "transparent" },

        particles: {
          number: { value: 70, density: { enable: true, area: 900 } },

          color: {
            value: ["#087FD2", "#0876BD", "#EF202B", "#ED202B"],
          },

          links: {
            enable: true,
            distance: 130,
            color: "#1d4ed8",
            opacity: 0.25,
            width: 1,
            triangles: {
              enable: false,
            },
          },

          move: {
            enable: true,
            speed: 0.6,
            direction: "none",
            random: true,
            straight: false,
            outModes: { default: "bounce" },
          },

          size: {
            value: { min: 1, max: 3 },
            animation: {
              enable: true,
              speed: 1.5,
              minimumValue: 0.5,
              sync: false,
            },
          },

          opacity: {
            value: { min: 0.40, max: 0.70 },
            animation: {
              enable: true,
              speed: 0.8,
              minimumValue: 0.2,
              sync: false,
            },
          },

          // A handful of larger "star" particles
          shape: { type: "circle" },
        },

        interactivity: {
          events: {
            onHover: { enable: true, mode: "grab" },
            onClick: { enable: false },
          },
          modes: {
            grab: {
              distance: 140,
              links: { opacity: 0.4, color: "#0876BD" },
            },
          },
        },

        emitters: [
          {
            position: { x: 50, y: 50 },
            rate: { delay: 3, quantity: 1 },
            particles: {
              color: { value: "#EF1111" },
              size: { value: 2 },
              opacity: { value: 0.5 },
              move: { speed: 0.4 },
              links: { enable: false },
              life: { count: 1, duration: { value: 8 } },
            },
          },
        ],
      }}
    />
  );
}