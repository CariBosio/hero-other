import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import styles from "./WaveKnockoutHero.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function WaveKnockoutHero() {
  const wrapperRef = useRef(null);
  const heroRef = useRef(null);
  const curtainRef = useRef(null);
  const imgRef = useRef(null);
  const hintRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.set(imgRef.current, { scale: 1.12 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "+=180%",
          pin: heroRef.current,
          scrub: 1,
        },
      });

      // 1. La cortina baja: la ola queda en el tercio inferior y NORONHA sale por abajo
      tl.to(
        curtainRef.current,
        {
          y: "104svh",
          ease: "none",
          duration: 1,
        },
        0,
      )
        // 2. Zoom-out suave sobre el paisaje
        .to(
          imgRef.current,
          {
            scale: 1,
            ease: "none",
            duration: 1,
          },
          0,
        )
        // 3. Desvanece la indicación de scroll
        .to(
          hintRef.current,
          {
            opacity: 0,
            duration: 0.2,
          },
          0,
        );
    }, wrapperRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <section ref={heroRef} className={styles.hero}>
        {/* CAPA 1: Fotografía costera completa */}
        <div className={styles.photoLayer}>
          <img
            ref={imgRef}
            src="noronha.webp"
            alt="Bahía de aguas turquesas y formaciones rocosas"
          />
        </div>

        {/* CAPA 2: Cortina negra con borde ondulado + texto calado NORONHA */}
        <div ref={curtainRef} className={styles.waveCurtain}>
          <svg
            className={styles.knockoutSurface}
            viewBox="0 0 1440 1500"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <mask id="noronha-wave-mask">
                {/* Blanco = panel negro visible; Negro = calado transparente */}
                <path
                  fill="white"
                  d="M0,45 Q360,0 720,45 T1440,45 L1440,1500 L0,1500 Z"
                />
                {/* Texto alto, condensado y pegado centrado en el viewport inicial */}
                <g transform="translate(720, 920)">
                  <text
                    x="0"
                    y="0"
                    fill="black"
                    fontFamily="'Bigger', sans-serif"
                    fontWeight="normal"
                    fontSize="380"
                    letterSpacing="-1"
                    textAnchor="middle"
                    dominantBaseline="central"
                  >
                    NORONHA
                  </text>
                </g>
              </mask>
            </defs>
            <rect
              width="1440"
              height="1500"
              fill="#050505"
              mask="url(#noronha-wave-mask)"
            />
          </svg>
          <div className={styles.knockoutSurface} aria-hidden="true" />

          {/* Textos con íconos en la zona superior de la ola */}
          <div className={styles.infoRow}>
            <div className={styles.infoCard}>
              <svg
                className={styles.iconBox}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M12 2L4 20l8-4 8 4L12 2z" />
              </svg>
              <p>
                Aguas cristalinas con visibilidad de hasta 50 metros, ideales
                para explorar arrecifes y vida marina única en el Atlántico.
              </p>
            </div>

            <div className={styles.infoCard}>
              <svg
                className={styles.iconBox}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
              </svg>
              <p>
                Un santuario ecológico protegido donde playas vírgenes y
                formaciones volcánicas crean postales inolvidables todo el año.
              </p>
            </div>
          </div>
        </div>

        <span ref={hintRef} className={styles.scrollHint}>
          Deslizá para descubrir
        </span>
      </section>
    </div>
  );
}
