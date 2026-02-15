import { Instagram, Facebook, Linkedin, Phone } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="bg-charcoal text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-display text-2xl mb-4">
              Studio <span className="italic text-gold-light">Aarna</span>
            </h3>
            <p className="font-body text-sm text-primary-foreground/60 leading-relaxed">
              Designing spaces that tell your story. Premium interior design studio crafting
              timeless environments across India.
            </p>
          </div>

          <div>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-primary-foreground/50 mb-4">Quick Links</p>
            <div className="flex flex-col gap-2">
              {["About", "Projects", "Services", "Gallery", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="font-body text-sm text-primary-foreground/70 hover:text-gold-light transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-primary-foreground/50 mb-4">Get In Touch</p>
            <p className="font-body text-sm text-primary-foreground/70 mb-2">
              42, Design Quarter, Jubilee Hills
            </p>
            <p className="font-body text-sm text-primary-foreground/70 mb-4">
              Hyderabad, Telangana 500033
            </p>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-body text-xs uppercase tracking-[0.15em] rounded-lg hover:bg-gold-light transition-colors"
            >
              <Phone className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-primary-foreground/40">
            © 2026 Studio Aarna Interiors. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:border-gold-light hover:text-gold-light transition-colors text-primary-foreground/60"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
