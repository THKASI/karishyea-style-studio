import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative bg-primary text-primary-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Premium Fashion
          </h1>
          <p className="text-xl md:text-2xl mb-4 opacity-90">
            Modern Style Meets Traditional Elegance
          </p>
          <p className="text-lg mb-8 opacity-75">
            Discover the finest collection from India's newest premium clothing brand
          </p>
          <Button 
            size="lg"
            variant="secondary"
            onClick={() => navigate("/shop")}
            className="text-lg px-8 py-3"
          >
            Shop Now
          </Button>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/10" />
    </section>
  );
};

export default Hero;