import { useState } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { accessoryRecommendations } from "@/lib/tryOnApi";
import { Sparkles, ArrowRight, Gem } from "lucide-react";
import { Link } from "react-router-dom";

const Accessories = () => {
  const [selectedEvent, setSelectedEvent] = useState<string>("party");

  const events = [
    { id: "wedding", name: "Wedding", icon: "💒" },
    { id: "party", name: "Party", icon: "🎉" },
    { id: "office", name: "Office", icon: "💼" },
    { id: "casual", name: "Casual", icon: "👕" },
    { id: "festival", name: "Festival", icon: "🎊" },
    { id: "formal", name: "Formal", icon: "🎩" },
  ];

  const getRecommendations = () => {
    const eventKey = selectedEvent as keyof typeof accessoryRecommendations.byEvent;
    return accessoryRecommendations.byEvent[eventKey];
  };

  const recommendations = getRecommendations();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Gem className="w-4 h-4" />
              Accessory Recommendations
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Complete Your Look
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get AI-curated accessory suggestions that perfectly complement
              your outfit and occasion.
            </p>
          </div>

          {/* Event Selection */}
          <div className="max-w-4xl mx-auto mb-12">
            <label className="block text-sm font-medium text-foreground mb-4 text-center">
              What's the occasion?
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {events.map((event) => (
                <button
                  key={event.id}
                  onClick={() => setSelectedEvent(event.id)}
                  className={`p-4 rounded-xl text-center transition-all ${
                    selectedEvent === event.id
                      ? "bg-primary text-primary-foreground scale-105"
                      : "bg-card border border-border hover:border-primary/50 hover:scale-105"
                  }`}
                >
                  <div className="text-3xl mb-2">{event.icon}</div>
                  <div className="text-sm font-medium">{event.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Accessory Categories */}
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {accessoryRecommendations.categories.map((category) => {
                const categoryKey = category.id as keyof typeof recommendations;
                const items = recommendations[categoryKey] as string[];
                
                return (
                  <div
                    key={category.id}
                    className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all hover:-translate-y-1"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-3xl">{category.icon}</div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {category.name}
                      </h3>
                    </div>
                    <ul className="space-y-2">
                      {items.map((item, index) => (
                        <li
                          key={index}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Pro Tips */}
            <div className="mt-12 bg-primary/5 border border-primary/20 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Styling Tips
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">1.</span>
                  Match metals — if wearing gold jewelry, pair with a gold-tone
                  watch and belt buckle.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">2.</span>
                  Less is more — don't overload with accessories; pick 3-4 key
                  pieces.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">3.</span>
                  Shoes make the outfit — invest in quality footwear that
                  complements your style.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">4.</span>
                  Consider the venue — formal events call for subtle elegance,
                  parties allow bold statements.
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div className="text-center mt-12">
              <p className="text-muted-foreground mb-4">
                Ready to see how these accessories look with your outfit?
              </p>
              <Button variant="hero" size="xl" asChild>
                <Link to="/try-on">
                  Try Virtual Try-On
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Accessories;
