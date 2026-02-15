import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Homeowner, Hyderabad",
    text: "Studio Aarna transformed our villa into a space that feels both luxurious and warm. Every detail was thoughtfully curated — it truly feels like home.",
  },
  {
    name: "Rajesh Menon",
    role: "CEO, TechFlow",
    text: "Our office redesign has completely changed how our team works. The space planning was brilliant, and the execution was flawless from start to finish.",
  },
  {
    name: "Kavitha Reddy",
    role: "Homeowner, Bangalore",
    text: "From the initial consultation to the final reveal, working with Aarna was an absolute pleasure. They understood our vision and elevated it beyond our expectations.",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-card" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-subheading mb-4">Testimonials</p>
          <div className="gold-line mx-auto mb-8" />
          <h2 className="section-heading">
            Client <span className="italic font-normal text-primary">Words</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="luxury-card p-8"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div>
                <p className="font-display text-base">{t.name}</p>
                <p className="font-body text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
