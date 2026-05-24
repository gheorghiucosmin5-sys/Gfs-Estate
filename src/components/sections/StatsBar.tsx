"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import Container from "@/components/ui/Container";

const stats = [
  { value: 500, suffix: "+", label: "Proprietăți tranzacționate" },
  { value: 12,  suffix: "",  label: "ani Experiență în București" },
  { value: 98,  suffix: "%", label: "Clienți mulțumiți" },
  { value: 25,  suffix: "+", label: "Cartiere acoperite" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const spanRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(spanRef, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!isInView) return;
    let frame: number;
    const start = performance.now();
    const duration = 1600;

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, target]);

  return (
    <span ref={spanRef} aria-live="off">
      {count}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <section
      className="bg-brand-purple-800 py-12"
      aria-label="Statistici GFS Estate"
    >
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-serif text-4xl md:text-5xl font-bold text-brand-gold-400 mb-2">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm md:text-base text-brand-purple-200">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
