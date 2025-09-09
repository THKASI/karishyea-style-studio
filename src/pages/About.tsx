import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="py-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About KarishYea Clothing
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Where tradition meets modern elegance, creating timeless pieces for the contemporary wardrobe.
            </p>
          </div>

          {/* Story Section */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4">
                Founded in 2025, KarishYea Clothing was born from a vision to bridge the gap between 
                India's rich textile heritage and contemporary fashion sensibilities. Our name embodies 
                the essence of style and elegance, representing a new generation of fashion-conscious 
                individuals who value both tradition and innovation.
              </p>
              <p className="text-muted-foreground mb-4">
                Every piece in our collection tells a story of craftsmanship, quality, and attention to detail. 
                We believe that clothing is not just about covering the body, but about expressing one's 
                personality and confidence.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop"
                alt="Fashion Design Process"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="bg-card p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                To become India's leading premium clothing brand that celebrates the perfect fusion of 
                traditional craftsmanship and modern design, empowering individuals to express their 
                unique style with confidence and elegance.
              </p>
            </div>
            <div className="bg-card p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground">
                To create exceptional clothing that combines premium quality materials, sustainable 
                practices, and innovative designs while supporting local artisans and preserving 
                India's rich textile traditions for future generations.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-12">Our Values</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  Q
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">Quality</h4>
                <p className="text-muted-foreground text-sm">
                  Premium materials and exceptional craftsmanship in every piece
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  S
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">Sustainability</h4>
                <p className="text-muted-foreground text-sm">
                  Environmentally conscious practices and ethical manufacturing
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  I
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">Innovation</h4>
                <p className="text-muted-foreground text-sm">
                  Continuous evolution in design and manufacturing techniques
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  T
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">Tradition</h4>
                <p className="text-muted-foreground text-sm">
                  Honoring India's rich textile heritage and craftsmanship legacy
                </p>
              </div>
            </div>
          </div>

          {/* Team Section */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">Made in India</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Proudly established in India, 2025. Every piece is crafted with love and precision, 
              supporting local communities and celebrating the incredible talent of Indian artisans 
              and designers.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;