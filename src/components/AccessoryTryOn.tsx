import { useState } from "react";
import { Button } from "@/components/ui/button";
import { accessoryRecommendations } from "@/lib/tryOnApi";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Sparkles, Upload, X, Undo2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AccessoryTryOnProps {
  outfitResultImage: string;
  onUpdateResult: (newImage: string) => void;
  onUndo: () => void;
  canUndo: boolean;
}

const AccessoryTryOn = ({ outfitResultImage, onUpdateResult, onUndo, canUndo }: AccessoryTryOnProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [accessoryImage, setAccessoryImage] = useState<File | null>(null);
  const [accessoryPreview, setAccessoryPreview] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleAccessorySelect = (file: File) => {
    setAccessoryImage(file);
    const reader = new FileReader();
    reader.onloadend = () => setAccessoryPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleRemoveAccessory = () => {
    setAccessoryImage(null);
    setAccessoryPreview("");
  };

  const handleApplyAccessory = async () => {
    if (!accessoryImage || !selectedCategory) {
      toast({
        title: "Missing Selection",
        description: "Please select a category and upload an accessory image.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      // Convert accessory image to base64
      const accessoryBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(accessoryImage);
      });

      const { data, error } = await supabase.functions.invoke("virtual-tryon", {
        body: {
          humanImage: outfitResultImage,
          clothImage: accessoryBase64,
          mode: "accessory",
          accessoryType: selectedCategory
        }
      });

      if (error) throw new Error(error.message);

      if (data.success && data.resultImage) {
        onUpdateResult(data.resultImage);
        toast({
          title: "Accessory Applied!",
          description: `${selectedCategory} has been added to your outfit.`,
        });
        // Reset for next accessory
        setAccessoryImage(null);
        setAccessoryPreview("");
      } else {
        throw new Error(data.error || "Failed to apply accessory");
      }
    } catch (error) {
      console.error("Accessory try-on error:", error);
      toast({
        title: "Error",
        description: "Failed to apply accessory. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full mt-12 pt-8 border-t border-border">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-secondary/50 text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Sparkles className="w-4 h-4" />
          Complete Your Look
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Add Accessories
        </h2>
        <p className="text-muted-foreground">
          Try on watches, shoes, jewelry and more on your new outfit
        </p>
        {canUndo && (
          <Button
            variant="outline"
            size="sm"
            onClick={onUndo}
            className="mt-4"
          >
            <Undo2 className="w-4 h-4 mr-2" />
            Undo Last Accessory
          </Button>
        )}
      </div>

      {/* Accessory Categories */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {accessoryRecommendations.categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-3 rounded-xl border transition-all ${
              selectedCategory === cat.id
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border hover:border-primary/50"
            }`}
          >
            <span className="text-xl mr-2">{cat.icon}</span>
            <span className="font-medium">{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Accessory Upload Area */}
      {selectedCategory && (
        <div className="max-w-md mx-auto mb-8">
          <p className="text-sm text-muted-foreground text-center mb-4">
            Upload a {accessoryRecommendations.categories.find(c => c.id === selectedCategory)?.name.toLowerCase()} image to try on
          </p>
          
          {!accessoryPreview ? (
            <label className="block cursor-pointer">
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors">
                <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Click to upload accessory</p>
                <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
              </div>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleAccessorySelect(e.target.files[0])}
              />
            </label>
          ) : (
            <div className="relative">
              <div className="aspect-square rounded-xl overflow-hidden border border-border bg-card">
                <img
                  src={accessoryPreview}
                  alt="Accessory"
                  className="w-full h-full object-contain"
                />
              </div>
              <button
                onClick={handleRemoveAccessory}
                className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1.5 hover:bg-destructive/80"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {accessoryPreview && (
            <Button
              variant="hero"
              size="lg"
              className="w-full mt-4"
              onClick={handleApplyAccessory}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Applying Accessory...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Apply {accessoryRecommendations.categories.find(c => c.id === selectedCategory)?.name}
                </>
              )}
            </Button>
          )}
        </div>
      )}

      {/* Suggested Accessories based on event */}
      {selectedCategory && (
        <div className="max-w-2xl mx-auto">
          <p className="text-sm text-muted-foreground text-center mb-4">
            Popular suggestions for this category:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {accessoryRecommendations.byEvent.casual[selectedCategory as keyof typeof accessoryRecommendations.byEvent.casual]?.map((item, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 bg-muted rounded-full text-sm text-muted-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AccessoryTryOn;
