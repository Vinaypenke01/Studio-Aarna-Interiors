import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MessageSquare, Lightbulb, PenTool, Hammer, CheckCircle } from "lucide-react";

const steps = [
  { icon: MessageSquare, title: "Consultation", desc: "Understanding your vision" },
  { icon: Lightbulb, title: "Concept", desc: "Crafting the design narrative" },
  { icon: PenTool, title: "Design", desc: "Detailed plans & 3D renders" },
  { icon: Hammer, title: "Execution", desc: "Precision craftsmanship" },
  { icon: CheckCircle, title: "Delivery", desc: "Your dream, realized" },
];

const ProcessSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-subheading mb-4">How We Work</p>
          <div className="gold-line mx-auto mb-8" />
          <h2 className="section-heading">
            Our <span className="italic font-normal text-primary">Process</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-[1px] bg-border -translate-y-1/2" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="text-center relative"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-card border border-border flex items-center justify-center relative z-10">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="font-body text-xs text-primary uppercase tracking-[0.15em] mb-1">Step {index + 1}</p>
                <h3 className="font-display text-lg mb-1">{step.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
