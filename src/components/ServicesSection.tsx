import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Home, Building2, LayoutGrid, Cuboid, Key } from "lucide-react";

const services = [
  { icon: Home, title: "Residential Interiors", desc: "Bespoke home designs that reflect your personality and lifestyle." },
  { icon: Building2, title: "Commercial Interiors", desc: "Inspiring workspaces that enhance productivity and brand identity." },
  { icon: LayoutGrid, title: "Space Planning", desc: "Optimized layouts that maximize flow, light, and functionality." },
  { icon: Cuboid, title: "3D Visualization", desc: "Photorealistic renders bringing your vision to life before execution." },
  { icon: Key, title: "Turnkey Projects", desc: "End-to-end design and execution for a seamless, stress-free experience." },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-subheading mb-4">What We Offer</p>
          <div className="gold-line mx-auto mb-8" />
          <h2 className="section-heading">
            Our <span className="italic font-normal text-primary">Services</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="luxury-card p-8 text-center group"
            >
              <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <service.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-display text-xl mb-3">{service.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
