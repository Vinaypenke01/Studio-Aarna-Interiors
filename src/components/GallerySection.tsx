import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import projectVilla from "@/assets/project-villa.jpg";
import projectFlat from "@/assets/project-flat.jpg";
import projectOffice from "@/assets/project-office.jpg";
import projectKitchen from "@/assets/project-kitchen.jpg";
import galleryBedroom from "@/assets/gallery-bedroom.jpg";
import galleryBathroom from "@/assets/gallery-bathroom.jpg";

const images = [
  { src: projectVilla, alt: "Villa Interior", span: "md:col-span-2 md:row-span-2" },
  { src: galleryBedroom, alt: "Bedroom Design", span: "" },
  { src: galleryBathroom, alt: "Bathroom Design", span: "" },
  { src: projectKitchen, alt: "Kitchen Design", span: "" },
  { src: projectFlat, alt: "Modern Flat", span: "" },
  { src: projectOffice, alt: "Office Space", span: "md:col-span-2" },
];

interface GallerySectionProps {
  limit?: number;
}

const GallerySection = ({ limit }: GallerySectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const displayedImages = limit ? images.slice(0, limit) : images;

  return (
    <section id="gallery" className="section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-subheading mb-4">Inspiration</p>
          <div className="gold-line mx-auto mb-8" />
          <h2 className="section-heading">
            Design <span className="italic font-normal text-primary">Gallery</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {displayedImages.map((img, index) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-xl aspect-square ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/30 transition-all duration-500 flex items-center justify-center">
                <p className="font-display text-primary-foreground text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {img.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {limit && (
          <div className="flex justify-center">
            <Link to="/gallery">
              <Button size="lg" className="px-8 bg-primary hover:bg-primary/90 text-white">
                View More Designs
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default GallerySection;
