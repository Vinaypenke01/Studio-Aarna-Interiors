import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import beforeImg from "@/assets/before.jpg";
import afterImg from "@/assets/after.jpg";

const BeforeAfterSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  return (
    <section className="section-padding bg-card" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-subheading mb-4">Transformation</p>
          <div className="gold-line mx-auto mb-8" />
          <h2 className="section-heading">
            Before & <span className="italic font-normal text-primary">After</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          ref={containerRef}
          className="relative aspect-[3/2] overflow-hidden rounded-xl cursor-col-resize select-none"
          onMouseMove={(e) => handleMove(e.clientX)}
          onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        >
          <img src={afterImg} alt="After" className="absolute inset-0 w-full h-full object-cover" />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <img src={beforeImg} alt="Before" className="absolute inset-0 w-full h-full object-cover" style={{ minWidth: containerRef.current?.offsetWidth }} />
          </div>
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-primary-foreground/80 z-10"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-primary border-2 border-primary-foreground/80 flex items-center justify-center">
              <span className="font-body text-primary-foreground text-xs">↔</span>
            </div>
          </div>
          <div className="absolute top-4 left-4 px-3 py-1 bg-charcoal/60 rounded font-body text-xs uppercase tracking-[0.15em] text-primary-foreground/90">Before</div>
          <div className="absolute top-4 right-4 px-3 py-1 bg-charcoal/60 rounded font-body text-xs uppercase tracking-[0.15em] text-primary-foreground/90">After</div>
        </motion.div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;
