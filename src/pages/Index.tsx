import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FeatureCard from "@/components/FeatureCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroBg from "@/assets/hero-bg.jpg";
import {
  Camera,
  Sparkles,
  Shirt,
  Clock,
  Shield,
  Wand2,
  ArrowRight,
  Gem,
  Users,
  CheckCircle,
} from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: Camera,
      title: "AI Virtual Try-On",
      description:
        "Upload your photo and any outfit to see how it looks on you instantly with realistic AI fitting.",
    },
    {
      icon: Sparkles,
      title: "Smart Outfit Assistant",
      description:
        "Get personalized outfit recommendations based on your event, body type, and style preferences.",
    },
    {
      icon: Gem,
      title: "Accessory Matching",
      description:
        "Receive AI-curated accessory suggestions that perfectly complement your chosen outfit.",
    },
    {
      icon: Clock,
      title: "Save Time",
      description:
        "No more waiting in long queues for trial rooms. Try multiple outfits in minutes.",
    },
    {
      icon: Shield,
      title: "100% Hygienic",
      description:
        "Avoid physical contact with clothes tried by others. Shop safely and hygienically.",
    },
    {
      icon: Wand2,
      title: "AI Precision",
      description:
        "Advanced AI ensures accurate body detection, pose alignment, and realistic cloth fitting.",
    },
  ];

  const stats = [
    { value: "50K+", label: "Outfits Tried" },
    { value: "15K+", label: "Happy Users" },
    { value: "99%", label: "Satisfaction" },
    { value: "3 sec", label: "Avg. Try-On Time" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
        </div>

        <div className="container relative z-10 mx-auto px-4 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              AI-Powered Fashion Technology
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              Try Before You Buy,{" "}
              <span className="text-primary">Virtually</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
              Experience the future of fashion shopping. MirrorVerse uses
              cutting-edge AI to let you try any outfit on your photo —
              instantly, hygienically, and realistically.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/try-on">
                  Start Virtual Try-On
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/outfit-assistant">Explore Outfits</Link>
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-6 mt-12 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>No Registration Required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>100% Free to Use</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Privacy Protected</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How MirrorVerse Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to transform your shopping experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Upload Your Photo",
                description:
                  "Take or upload a clear full-body photo of yourself",
                icon: Camera,
              },
              {
                step: "02",
                title: "Select an Outfit",
                description:
                  "Choose from our collection or upload any outfit image",
                icon: Shirt,
              },
              {
                step: "03",
                title: "See the Magic",
                description:
                  "Our AI fits the outfit on you with realistic precision",
                icon: Sparkles,
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative p-8 rounded-2xl bg-card border border-border text-center group hover:border-primary/50 transition-all"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold">
                  Step {item.step}
                </div>
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mt-4 mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose MirrorVerse?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Revolutionizing fashion retail with AI-powered virtual try-on
              technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Problem Solution Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Solving Real Problems in Fashion Retail
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-destructive" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      Long Waiting Times
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      No more waiting 15-30 minutes for trial rooms. Try outfits
                      instantly on your phone.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-destructive" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      Hygiene Concerns
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Avoid wearing clothes tried by dozens of others. Shop
                      safely and hygienically.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-destructive" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      Decision Fatigue
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Get AI-powered recommendations tailored to your body type
                      and the occasion.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 via-primary/10 to-transparent flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                    <Sparkles className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    Ready to Experience the Future?
                  </h3>
                  <Button variant="hero" size="lg" asChild>
                    <Link to="/try-on">
                      Try It Now
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Start Your Virtual Try-On Journey
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
            Join thousands of smart shoppers who are saving time and shopping
            hygienically with MirrorVerse.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant="secondary"
              size="xl"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              asChild
            >
              <Link to="/try-on">
                <Camera className="w-5 h-5" />
                Upload Your Photo
              </Link>
            </Button>
            <Button
              variant="glass"
              size="xl"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <Link to="/outfit-assistant">Browse Outfit Ideas</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
