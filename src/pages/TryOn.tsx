import { useState } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImageUploader from "@/components/ImageUploader";
import ProcessingOverlay from "@/components/ProcessingOverlay";
import ResultComparison from "@/components/ResultComparison";
import { performVirtualTryOn } from "@/lib/tryOnApi";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, Info, Sparkles } from "lucide-react";

type Step = "upload" | "processing" | "result";

const TryOn = () => {
  const [step, setStep] = useState<Step>("upload");
  const [humanImage, setHumanImage] = useState<File | null>(null);
  const [clothImage, setClothImage] = useState<File | null>(null);
  const [humanPreview, setHumanPreview] = useState<string>("");
  const [resultImage, setResultImage] = useState<string>("");
  const { toast } = useToast();

  const handleHumanImageSelect = (file: File | null) => {
    setHumanImage(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setHumanPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setHumanPreview("");
    }
  };

  const handleTryOn = async () => {
    if (!humanImage || !clothImage) {
      toast({
        title: "Missing Images",
        description: "Please upload both your photo and an outfit image.",
        variant: "destructive",
      });
      return;
    }

    setStep("processing");

    try {
      const result = await performVirtualTryOn(humanImage, clothImage);

      if (result.success && result.resultImage) {
        setResultImage(result.resultImage);
        setStep("result");
        toast({
          title: "Try-On Complete!",
          description: "Your virtual try-on is ready to view.",
        });
      } else {
        throw new Error(result.error || "Failed to process try-on");
      }
    } catch (error) {
      console.error("Try-on error:", error);
      toast({
        title: "Processing Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
      setStep("upload");
    }
  };

  const handleReset = () => {
    setStep("upload");
    setHumanImage(null);
    setClothImage(null);
    setHumanPreview("");
    setResultImage("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {step === "processing" && (
        <ProcessingOverlay message="Connecting to AI models (Kolors/IDM-VTON)... This may take 15-60 seconds for high-quality results." />
      )}

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {step === "upload" && (
            <>
              {/* Header */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                  <Sparkles className="w-4 h-4" />
                  AI Virtual Try-On
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
                  Try Any Outfit Virtually
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Upload your photo and the outfit you want to try. Our AI will
                  show you how it looks on you.
                </p>
              </div>

              {/* Tips Banner */}
              <div className="max-w-4xl mx-auto mb-8">
                <div className="bg-card border border-border rounded-xl p-4 flex items-start gap-3">
                  <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Tips for best results:</strong>{" "}
                    Use a clear, well-lit full-body photo. Stand straight with arms slightly away from your body. For outfits, use images with a clean background.
                  </div>
                </div>
              </div>

              {/* Upload Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
                <ImageUploader
                  label="Your Photo"
                  description="Upload a clear full-body photo"
                  onImageSelect={handleHumanImageSelect}
                />
                <ImageUploader
                  label="Outfit Image"
                  description="Upload the outfit you want to try"
                  onImageSelect={setClothImage}
                />
              </div>

              {/* Action Button */}
              <div className="text-center">
                <Button
                  variant="hero"
                  size="xl"
                  onClick={handleTryOn}
                  disabled={!humanImage || !clothImage}
                  className="min-w-[250px]"
                >
                  <Sparkles className="w-5 h-5" />
                  Generate Try-On
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <p className="text-sm text-muted-foreground mt-4">
                  Processing typically takes 5-15 seconds
                </p>
              </div>
            </>
          )}

          {step === "result" && humanPreview && resultImage && (
            <>
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                  <Sparkles className="w-4 h-4" />
                  Try-On Result
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Here's How You Look!
                </h1>
                <p className="text-lg text-muted-foreground">
                  Compare the original with your virtual try-on result
                </p>
              </div>

              <ResultComparison
                originalImage={humanPreview}
                resultImage={resultImage}
                onReset={handleReset}
              />
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TryOn;
