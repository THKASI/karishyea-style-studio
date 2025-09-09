import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <img 
              src="/lovable-uploads/d79dd2cd-533b-4562-ad69-8cd6d958ed4d.png" 
              alt="KarishYea Clothing" 
              className="h-16 w-auto mb-4"
            />
            <p className="text-primary-foreground/80 mb-4 max-w-md">
              Premium clothing brand inspired by tradition and modern style. 
              Established in India, 2025.
            </p>
            <div className="flex space-x-4">
              <Button variant="outline" size="icon" className="border-primary-foreground/20 hover:bg-primary-foreground/10">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="border-primary-foreground/20 hover:bg-primary-foreground/10">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="border-primary-foreground/20 hover:bg-primary-foreground/10">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Home
              </Link>
              <Link to="/shop" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Shop
              </Link>
              <Link to="/about" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                About Us
              </Link>
              <Link to="/contact" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Contact Us
              </Link>
              <Link to="/wishlist" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Wishlist
              </Link>
              <Link to="/cart" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Cart
              </Link>
            </div>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Policies</h4>
            <div className="space-y-2">
              <Link to="/shipping" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Shipping Policy
              </Link>
              <Link to="/returns" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Return Policy
              </Link>
              <Link to="/privacy" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Terms of Service
              </Link>
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
              <div className="flex space-x-2">
                <Input 
                  placeholder="Your email" 
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
                />
                <Button variant="secondary" size="sm">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/80">
            © 2025 KarishYea Clothing. All rights reserved. Made with ❤️ in India.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;