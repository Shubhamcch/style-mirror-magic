import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import mirriverselogo from "@/assets/mirriverse-logo.png";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img 
                  src={mirriverselogo} 
                  alt="MirriVerse Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xl font-bold text-foreground">MirrorVerse</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-md">
              Experience the future of fashion with AI-powered virtual try-on technology. 
              Try clothes without wearing them, save time, and shop hygienically.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/try-on" className="hover:text-primary transition-colors">Virtual Try-On</Link></li>
              <li><Link to="/outfit-assistant" className="hover:text-primary transition-colors">Outfit Assistant</Link></li>
              <li><Link to="/accessories" className="hover:text-primary transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Benefits</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>No Physical Trials</li>
              <li>100% Hygienic</li>
              <li>Save Time</li>
              <li>Smart Recommendations</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 MirrorVerse. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-primary" /> for the future of fashion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
