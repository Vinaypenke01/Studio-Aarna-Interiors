import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import designerPortrait from "@/assets/designer-portrait.jpg";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-[3/4] overflow-hidden rounded-xl">
            <img
              src={designerPortrait}
              alt="Aarna - Principal Designer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-primary/30 rounded-xl hidden lg:block" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="section-subheading mb-4">About the Designer</p>
          <div className="gold-line mb-8" />
          <h2 className="section-heading mb-6">
            Where Elegance
            <span className="block italic font-normal text-primary">Meets Function</span>
          </h2>
          <p className="font-body text-muted-foreground leading-relaxed mb-6">
            With over 12 years of experience transforming spaces across India, 
            Aarna brings a refined eye for detail and an intuitive understanding 
            of how spaces shape our daily lives. Every project begins with listening — 
            understanding the rhythm of your life and translating it into spaces 
            that feel both timeless and deeply personal.
          </p>
          <p className="font-body text-muted-foreground leading-relaxed mb-8">
            Our philosophy is rooted in the belief that luxury lies in simplicity. 
            We curate materials, light, and form to create environments that breathe 
            warmth and sophistication.
          </p>

          <div className="grid grid-cols-3 gap-8">
            {[
              { number: "150+", label: "Projects" },
              { number: "12+", label: "Years" },
              { number: "8", label: "Awards" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl md:text-4xl text-primary font-medium">{stat.number}</p>
                <p className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
