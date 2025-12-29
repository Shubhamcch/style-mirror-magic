import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Share2, RotateCcw } from "lucide-react";
import AccessoryTryOn from "./AccessoryTryOn";

interface ResultComparisonProps {
  originalImage: string;
  resultImage: string;
  onReset: () => void;
}

const ResultComparison = ({
  originalImage,
  resultImage,
  onReset,
}: ResultComparisonProps) => {
  const [showOriginal, setShowOriginal] = useState(false);
  const [currentResult, setCurrentResult] = useState(resultImage);
  const [imageHistory, setImageHistory] = useState<string[]>([resultImage]);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = currentResult;
    link.download = "mirrorverse-try-on.png";
    link.click();
  };

  const handleAccessoryUpdate = (newImage: string) => {
    setImageHistory(prev => [...prev, newImage]);
    setCurrentResult(newImage);
  };

  const handleUndo = () => {
    if (imageHistory.length > 1) {
      const newHistory = [...imageHistory];
      newHistory.pop();
      setImageHistory(newHistory);
      setCurrentResult(newHistory[newHistory.length - 1]);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-muted-foreground">Original</h3>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-border bg-card flex items-center justify-center">
            <img
              src={originalImage}
              alt="Original"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-primary">Try-On Result</h3>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden border-2 border-primary/50 bg-card relative group flex items-center justify-center">
            <img
              src={showOriginal ? originalImage : currentResult}
              alt="Result"
              className="max-w-full max-h-full object-contain transition-opacity"
            />
            <button
              className="absolute inset-0 flex items-center justify-center bg-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity"
              onMouseDown={() => setShowOriginal(true)}
              onMouseUp={() => setShowOriginal(false)}
              onMouseLeave={() => setShowOriginal(false)}
            >
              <span className="text-sm font-medium bg-card/90 px-4 py-2 rounded-full">
                Hold to see original
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        <Button variant="hero" onClick={handleDownload}>
          <Download className="w-4 h-4" />
          Download Result
        </Button>
        <Button variant="heroOutline">
          <Share2 className="w-4 h-4" />
          Share
        </Button>
        <Button variant="glass" onClick={onReset}>
          <RotateCcw className="w-4 h-4" />
          Try Another
        </Button>
      </div>

      {/* Accessory Try-On Section */}
      <AccessoryTryOn 
        outfitResultImage={currentResult} 
        onUpdateResult={handleAccessoryUpdate}
        onUndo={handleUndo}
        canUndo={imageHistory.length > 1}
      />
    </div>
  );
};

export default ResultComparison;
