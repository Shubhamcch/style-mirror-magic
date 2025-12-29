import { useState } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { outfitRecommendations } from "@/lib/tryOnApi";
import { Sparkles, ArrowRight, User, Palette } from "lucide-react";
import { Link } from "react-router-dom";

type Gender = "male" | "female";

const OutfitAssistant = () => {
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [selectedGender, setSelectedGender] = useState<Gender>("female");

  const getRecommendations = () => {
    if (!selectedEvent) return null;
    const eventKey = selectedEvent as keyof typeof outfitRecommendations.suggestions;
    return outfitRecommendations.suggestions[eventKey];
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
              <Sparkles className="w-4 h-4" />
              Smart Outfit Assistant
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Get Personalized Outfit Ideas
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tell us about your event and we'll suggest the perfect outfits,
              colors, and styles for you.
            </p>
          </div>

          {/* Gender Selection */}
          <div className="max-w-xl mx-auto mb-10">
            <label className="block text-sm font-medium text-foreground mb-3 text-center">
              <User className="w-4 h-4 inline mr-2" />
              I'm shopping for
            </label>
            <div className="flex gap-4 justify-center">
              {(["male", "female"] as Gender[]).map((gender) => (
                <button
                  key={gender}
                  onClick={() => setSelectedGender(gender)}
                  className={`px-8 py-3 rounded-xl font-medium transition-all ${
                    selectedGender === gender
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border text-foreground hover:border-primary/50"
                  }`}
                >
                  {gender === "male" ? "👔 Men" : "👗 Women"}
                </button>
              ))}
            </div>
          </div>

          {/* Event Selection */}
          <div className="max-w-4xl mx-auto mb-12">
            <label className="block text-sm font-medium text-foreground mb-4 text-center">
              Select your occasion
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {outfitRecommendations.events.map((event) => (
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

          {/* Recommendations */}
          {recommendations && (
            <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
              {/* Outfit Types */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="text-2xl">👔</span>
                  Recommended Outfits
                </h3>
                <div className="flex flex-wrap gap-3">
                  {recommendations[selectedGender].map((outfit) => (
                    <div
                      key={outfit}
                      className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {outfit}
                    </div>
                  ))}
                </div>
              </div>

              {/* Color Suggestions */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-primary" />
                  Suggested Colors
                </h3>
                <div className="flex flex-wrap gap-3">
                  {recommendations.colors.map((color) => (
                    <div
                      key={color}
                      className="px-4 py-2 bg-muted text-foreground rounded-full text-sm font-medium flex items-center gap-2"
                    >
                      <div
                        className="w-4 h-4 rounded-full border border-border"
                        style={{
                          backgroundColor:
                            color.toLowerCase() === "gold"
                              ? "#FFD700"
                              : color.toLowerCase() === "cream"
                              ? "#FFFDD0"
                              : color.toLowerCase() === "maroon"
                              ? "#800000"
                              : color.toLowerCase() === "royal blue"
                              ? "#4169E1"
                              : color.toLowerCase() === "metallic"
                              ? "#AAA9AD"
                              : color.toLowerCase() === "burgundy"
                              ? "#800020"
                              : color.toLowerCase() === "navy"
                              ? "#000080"
                              : color.toLowerCase() === "grey"
                              ? "#808080"
                              : color.toLowerCase() === "beige"
                              ? "#F5F5DC"
                              : color.toLowerCase() === "denim"
                              ? "#1560BD"
                              : color.toLowerCase() === "pastels"
                              ? "#FFD1DC"
                              : color.toLowerCase() === "earth tones"
                              ? "#5C4033"
                              : color.toLowerCase() === "charcoal"
                              ? "#36454F"
                              : color.toLowerCase() === "deep purple"
                              ? "#301934"
                              : color.toLowerCase(),
                        }}
                      />
                      {color}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="text-center pt-4">
                <Button variant="hero" size="xl" asChild>
                  <Link to="/try-on">
                    Try These Outfits Virtually
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
              </div>
            </div>
          )}

          {!selectedEvent && (
            <div className="text-center py-12">
              <div className="w-20 h-20 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-10 h-10 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">
                Select an occasion above to get personalized outfit recommendations
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OutfitAssistant;
