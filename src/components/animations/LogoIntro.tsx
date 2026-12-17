
import { useEffect, useRef } from "react";
import gsap from "gsap";

interface LogoIntroProps {
  onComplete: () => void;
}

export default function LogoIntro({ onComplete }: LogoIntroProps) {
  const introRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onComplete();
      return;
    }
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete,
      });

      gsap.set(logoRef.current, {
        opacity: 0,
        scale: 0.65,
        y: 25,
        filter: "blur(14px)",
      });

      gsap.set(glowRef.current, { opacity: 0 });
      gsap.set(sweepRef.current, { xPercent: -160 });
      gsap.set(captionRef.current, {
        opacity: 0,
        y: 15,
      });

      timeline
        .to(glowRef.current, {
          opacity: 0.8,
          duration: 1.2,
        })
        .to(logoRef.current, {
          opacity: 1,
          scale: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.5,
          ease: "back.out(1.3)",
        }, "-=0.3")
        .to(captionRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
        }, "-=0.5")
        .to(sweepRef.current, {
          xPercent: 160,
          duration: 1.4,
          ease: "power2.inOut",
        }, "+=0.2")
        .to({}, { duration: 0.9 })
        .to(introRef.current, {
          opacity: 0,
          duration: 1,
          ease: "power2.inOut",
        })
        .set(introRef.current, {
          display: "none",
        });
    }, introRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={introRef} className="logo-intro">
      <div ref={glowRef} className="intro-glow" />

      <div className="logo-stage">
        <img
          ref={logoRef}
          src="/thimzy-logo.png"
          alt="THIMZY DEZIGNS"
          className="intro-logo"
          onError={() => console.error("THIMZY logo could not be loaded.")}
        />

        <div ref={sweepRef} className="logo-sweep" />
      </div>

      <p ref={captionRef} className="intro-caption">
        TURNING CREATIVITY INTO IMPACT
      </p>
    </div>
  );
}
