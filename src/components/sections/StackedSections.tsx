import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import "./StackedSections.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SectionData {
  title: string;
  description: string;
  color: string;
}

const sections: SectionData[] = [
  { title: "Discover", description: "Explore new possibilities and ideas.", color: "#202B45" },
  { title: "Create", description: "Turn your ideas into something amazing.", color: "#7257E8" },
  { title: "Experience", description: "Enjoy a seamless digital experience.", color: "#D95D45" },
  { title: "Grow", description: "Build something extraordinary.", color: "#218C78" },
];

export default function StackedSections() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".stack-card");

      // ✅ Paksa GPU compositing sebelum animasi mulai
      gsap.set(cards, { force3D: true });

      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;

        gsap.to(card, {
          scale: 0.9,
          y: -30,
          opacity: 0.6,
          ease: "none",
          force3D: true, // ✅ transform lewat GPU, bukan CPU

          scrollTrigger: {
            trigger: cards[index + 1],
            start: "top 85%",
            end: "top 20%",
            scrub: 0.5,            // ✅ buffer 0.5s — jauh lebih smooth dari `true`
            invalidateOnRefresh: true, // ✅ recalculate posisi saat resize/rotate
            fastScrollEnd: true,       // ✅ snap ke end state saat fling scroll mobile
          },
        });
      });
    },
    { scope: container }
  );

  return (
    <main ref={container} className="stack-container">
      {sections.map((section, index) => (
        <section
          className="stack-card"
          key={section.title}
          style={{
            backgroundColor: section.color,
            zIndex: index + 1,
          }}
        >
          <span className="stack-number">0{index + 1}</span>
          <div className="stack-content">
            <h1>{section.title}</h1>
            <p>{section.description}</p>
          </div>
        </section>
      ))}
    </main>
  );
}