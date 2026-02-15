import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section-padding bg-card" ref={ref}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-subheading mb-4">Get In Touch</p>
          <div className="gold-line mx-auto mb-8" />
          <h2 className="section-heading">
            Book a <span className="italic font-normal text-primary">Consultation</span>
          </h2>
          <p className="font-body text-muted-foreground mt-4 max-w-lg mx-auto">
            Let's discuss your vision. Share your project details and we'll get back to you within 24 hours.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              required
              className="w-full px-4 py-3.5 bg-background border border-border rounded-lg font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              required
              className="w-full px-4 py-3.5 bg-background border border-border rounded-lg font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <select
              className="w-full px-4 py-3.5 bg-background border border-border rounded-lg font-body text-sm text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              defaultValue=""
            >
              <option value="" disabled>Project Type</option>
              <option>Residential Interior</option>
              <option>Commercial Interior</option>
              <option>Space Planning</option>
              <option>Turnkey Project</option>
            </select>
            <select
              className="w-full px-4 py-3.5 bg-background border border-border rounded-lg font-body text-sm text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              defaultValue=""
            >
              <option value="" disabled>Budget Range</option>
              <option>₹5L – ₹15L</option>
              <option>₹15L – ₹30L</option>
              <option>₹30L – ₹50L</option>
              <option>₹50L+</option>
            </select>
          </div>
          <textarea
            rows={4}
            placeholder="Tell us about your project..."
            className="w-full px-4 py-3.5 bg-background border border-border rounded-lg font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
          />
          <div className="text-center">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-10 py-3.5 bg-primary text-primary-foreground font-body text-sm uppercase tracking-[0.2em] hover:bg-gold-light transition-colors duration-300 rounded-lg"
            >
              {submitted ? "Message Sent ✓" : (
                <>
                  Send Message
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
