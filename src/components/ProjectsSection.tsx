import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import projectVilla from "@/assets/project-villa.jpg";
import projectFlat from "@/assets/project-flat.jpg";
import projectOffice from "@/assets/project-office.jpg";
import projectKitchen from "@/assets/project-kitchen.jpg";

const projects = [
  { image: projectVilla, title: "Elegant Villa", location: "Hyderabad", category: "Living Room" },
  { image: projectFlat, title: "Modern Flat", location: "Bangalore", category: "Full Home" },
  { image: projectOffice, title: "Minimal Office", location: "Chennai", category: "Office Interior" },
  { image: projectKitchen, title: "Luxury Kitchen", location: "Vizag", category: "Modular Kitchen" },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding bg-card" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-subheading mb-4">Portfolio</p>
          <div className="gold-line mx-auto mb-8" />
          <h2 className="section-heading">
            Featured <span className="italic font-normal text-primary">Projects</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/50 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <p className="font-body text-xs uppercase tracking-[0.2em] text-gold-light mb-1">{project.category}</p>
                <h3 className="font-display text-2xl text-primary-foreground">{project.title}</h3>
                <p className="font-body text-sm text-primary-foreground/70">{project.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
