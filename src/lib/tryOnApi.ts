// Virtual Try-On API using Lovable Cloud AI
import { supabase } from "@/integrations/supabase/client";

export interface TryOnResult {
  success: boolean;
  resultImage?: string;
  error?: string;
}

async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Main function that uses Lovable Cloud AI for virtual try-on
export async function performVirtualTryOn(
  humanImage: File,
  clothImage: File
): Promise<TryOnResult> {
  try {
    console.log("Starting virtual try-on with Lovable Cloud AI...");
    
    // Convert images to base64
    const humanBase64 = await fileToBase64(humanImage);
    const clothBase64 = await fileToBase64(clothImage);
    
    console.log("Images converted, calling AI edge function...");
    
    // Call the edge function
    const { data, error } = await supabase.functions.invoke("virtual-tryon", {
      body: {
        humanImage: humanBase64,
        clothImage: clothBase64
      }
    });
    
    if (error) {
      console.error("Edge function error:", error);
      throw new Error(error.message || "Failed to process try-on");
    }
    
    if (!data.success || !data.resultImage) {
      console.error("Try-on failed:", data.error);
      throw new Error(data.error || "Failed to generate try-on result");
    }
    
    console.log("Virtual try-on completed successfully!");
    return {
      success: true,
      resultImage: data.resultImage
    };
    
  } catch (error) {
    console.error("Virtual try-on error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred"
    };
  }
}

// Outfit recommendation data
export const outfitRecommendations = {
  events: [
    { id: "wedding", name: "Wedding", icon: "💒" },
    { id: "party", name: "Party", icon: "🎉" },
    { id: "office", name: "Office", icon: "💼" },
    { id: "casual", name: "Casual", icon: "👕" },
    { id: "festival", name: "Festival", icon: "🎊" },
    { id: "formal", name: "Formal", icon: "🎩" },
  ],
  suggestions: {
    wedding: {
      male: ["Sherwani", "Kurta Pajama", "Indo-Western", "Formal Suit"],
      female: ["Saree", "Lehenga", "Anarkali", "Gown"],
      colors: ["Maroon", "Gold", "Royal Blue", "Cream"],
    },
    party: {
      male: ["Blazer with Jeans", "Printed Shirt", "Leather Jacket"],
      female: ["Cocktail Dress", "Jumpsuit", "Party Gown"],
      colors: ["Black", "Red", "Metallic", "Burgundy"],
    },
    office: {
      male: ["Formal Shirt", "Blazer", "Chinos with Polo"],
      female: ["Formal Blouse", "Pencil Skirt", "Kurti with Pants"],
      colors: ["Navy", "White", "Grey", "Beige"],
    },
    casual: {
      male: ["T-Shirt with Jeans", "Hoodie", "Casual Shirt"],
      female: ["Jeans with Top", "Maxi Dress", "Culottes"],
      colors: ["Denim", "White", "Pastels", "Earth Tones"],
    },
    festival: {
      male: ["Kurta", "Dhoti Kurta", "Nehru Jacket"],
      female: ["Saree", "Salwar Suit", "Sharara Set"],
      colors: ["Orange", "Yellow", "Green", "Pink"],
    },
    formal: {
      male: ["Three-Piece Suit", "Tuxedo", "Formal Shirt & Tie"],
      female: ["Evening Gown", "Formal Saree", "Power Suit"],
      colors: ["Black", "Navy", "Charcoal", "Deep Purple"],
    },
  },
};

// Accessory recommendations
export const accessoryRecommendations = {
  categories: [
    { id: "watches", name: "Watches", icon: "⌚" },
    { id: "belts", name: "Belts", icon: "🥋" },
    { id: "shoes", name: "Shoes", icon: "👞" },
    { id: "jewelry", name: "Jewelry", icon: "💎" },
    { id: "sunglasses", name: "Sunglasses", icon: "🕶️" },
    { id: "bags", name: "Bags", icon: "👜" },
  ],
  byEvent: {
    wedding: {
      watches: ["Gold Classic", "Diamond Studded", "Rose Gold"],
      belts: ["Leather with Gold Buckle", "Embroidered"],
      shoes: ["Mojaris", "Oxford", "Loafers"],
      jewelry: ["Gold Chain", "Statement Ring", "Pearl Set"],
      sunglasses: ["Aviator Gold", "Round Classic"],
      bags: ["Clutch", "Potli Bag"],
    },
    party: {
      watches: ["Smart Watch", "Chronograph", "Minimalist"],
      belts: ["Slim Leather", "Statement Buckle"],
      shoes: ["Heels", "Boots", "Stilettos"],
      jewelry: ["Cocktail Rings", "Drop Earrings", "Layered Necklace"],
      sunglasses: ["Cat Eye", "Oversized"],
      bags: ["Sling Bag", "Evening Clutch"],
    },
    office: {
      watches: ["Minimalist", "Smart Watch", "Classic Leather"],
      belts: ["Formal Leather", "Reversible"],
      shoes: ["Oxford", "Pumps", "Loafers"],
      jewelry: ["Stud Earrings", "Simple Pendant", "Cuff Links"],
      sunglasses: ["Wayfarers", "Rectangle"],
      bags: ["Laptop Bag", "Tote", "Briefcase"],
    },
    casual: {
      watches: ["Sports Watch", "Digital", "Canvas Strap"],
      belts: ["Canvas", "Casual Leather"],
      shoes: ["Sneakers", "Sandals", "Loafers"],
      jewelry: ["Beaded Bracelet", "Simple Studs"],
      sunglasses: ["Wayfarers", "Round"],
      bags: ["Backpack", "Crossbody"],
    },
    festival: {
      watches: ["Traditional", "Ethnic Design"],
      belts: ["Embroidered", "Mirror Work"],
      shoes: ["Juttis", "Kolhapuris", "Ethnic Heels"],
      jewelry: ["Kundan Set", "Maang Tikka", "Bangles"],
      sunglasses: ["Ethnic Frame", "Mirror Lens"],
      bags: ["Potli Bag", "Embroidered Clutch"],
    },
    formal: {
      watches: ["Luxury Classic", "Platinum", "Chronograph"],
      belts: ["Premium Leather", "Designer Buckle"],
      shoes: ["Patent Leather", "Stilettos", "Brogues"],
      jewelry: ["Diamond Studs", "Elegant Watch", "Cuff Links"],
      sunglasses: ["Rimless", "Classic Aviator"],
      bags: ["Designer Clutch", "Formal Handbag"],
    },
  },
};
