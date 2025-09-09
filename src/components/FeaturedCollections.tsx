import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const FeaturedCollections = () => {
  const navigate = useNavigate();

  const collections = [
    {
      title: "New Arrivals",
      description: "Latest trends for the modern wardrobe",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=500&fit=crop",
    },
    {
      title: "Trending Now",
      description: "What everyone's talking about",
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=500&fit=crop",
    },
    {
      title: "Best Sellers",
      description: "Customer favorites that never go out of style",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=500&fit=crop",
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Collections
          </h2>
          <p className="text-muted-foreground text-lg">
            Curated styles for every occasion
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <Card key={index} className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <CardContent className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">{collection.title}</h3>
                  <p className="text-sm opacity-90 mb-4">{collection.description}</p>
                  <Button 
                    variant="secondary" 
                    size="sm"
                    onClick={() => navigate("/shop")}
                  >
                    Explore Collection
                  </Button>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;