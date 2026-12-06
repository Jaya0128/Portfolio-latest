import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";

let registered = false;

export function ensureGsapPlugins(): void {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger, Flip, SplitText);
  registered = true;
}

export interface HeroTransitionElements {
  section: HTMLElement;
  heroCopy: HTMLElement;
  card: HTMLElement;
  onEnterChat: () => void;
  onLeaveChat: () => void;
}

/**
 * Sets up the pinned, scrubbed perspective shift from the tilted 3D hero card
 * into the flat full-viewport chat frame.
 * Returns a cleanup function that reverts all GSAP tweens and ScrollTriggers.
 */
export function initHeroTransition({
  section,
  heroCopy,
  card,
  onEnterChat,
  onLeaveChat,
}: HeroTransitionElements): () => void {
  ensureGsapPlugins();

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion) {
    // No 3D, no pin/scrub; simple cross-fade triggered by scroll position.
    const ctx = gsap.context(() => {
      gsap.set(card, { clearProps: "transform" });

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=40%",
        onEnter: () => {
          onEnterChat();
        },
        onLeave: () => {
          onEnterChat();
        },
        onLeaveBack: () => {
          onLeaveChat();
        },
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }

  let chatMounted = false;
  const setChatState = (active: boolean) => {
    if (active === chatMounted) return;
    chatMounted = active;
    if (active) {
      onEnterChat();
    } else {
      onLeaveChat();
    }
  };

  const ctx = gsap.context(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const startRotateX = isMobile ? 32 : 55;
    const startRotateZ = isMobile ? -6 : -12;
    const startScale = isMobile ? 0.84 : 0.74;
    const startY = isMobile ? "42vh" : "46vh";

    gsap.set(card, {
      transformOrigin: "50% 50%",
      rotateX: startRotateX,
      rotateZ: startRotateZ,
      scale: startScale,
      y: startY,
      force3D: true,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight}`,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setChatState(self.progress >= 0.985);
        },
        onLeave: () => {
          setChatState(true);
        },
        onEnterBack: () => {
          setChatState(false);
        },
      },
    });

    tl.to(
      heroCopy,
      {
        y: -120,
        opacity: 0,
        ease: "power3.out",
        duration: 0.55,
      },
      0
    ).to(
      card,
      {
        rotateX: 0,
        rotateZ: 0,
        scale: 1,
        y: 0,
        ease: "none",
        duration: 1,
      },
      0
    );
  }, section);

  return () => {
    ctx.revert();
  };
}

export function scrollToChatStart(): void {
  if (typeof window === "undefined") return;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  window.scrollTo({
    top: window.innerHeight,
    behavior: reducedMotion ? "auto" : "smooth",
  });
}
