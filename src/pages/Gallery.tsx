import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import FooterSection from "../components/FooterSection";
import GallerySection from "../components/GallerySection";

const Gallery = () => {
    return (
        <div className="min-h-screen bg-background">
            <div className="pt-8 px-6 md:px-12">
                <Link to="/">
                    <Button variant="ghost" className="gap-2 pl-0 hover:bg-transparent hover:text-primary">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Button>
                </Link>
            </div>
            <div className="pt-8">
                <GallerySection />
            </div>
            <FooterSection />
        </div>
    );
};

export default Gallery;
