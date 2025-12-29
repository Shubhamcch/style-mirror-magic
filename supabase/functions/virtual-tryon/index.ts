import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { humanImage, clothImage, mode, accessoryType } = await req.json();

    console.log("Virtual try-on request received");
    console.log("Mode:", mode || "outfit");
    if (accessoryType) console.log("Accessory type:", accessoryType);

    if (!humanImage || !clothImage) {
      console.error("Missing images:", { hasHuman: !!humanImage, hasCloth: !!clothImage });
      return new Response(
        JSON.stringify({ success: false, error: "Both images are required" }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY not configured");
      return new Response(
        JSON.stringify({ success: false, error: "AI service not configured" }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Build the prompt based on mode
    let prompt: string;
    if (mode === "accessory") {
      const accessoryPrompts: Record<string, string> = {
        watches: `You are an expert image editor. Add the watch from the second image onto the person's wrist in the first image.

CRITICAL INSTRUCTIONS:
1. Keep the person, their outfit, pose, and background EXACTLY the same
2. Add the watch naturally on the visible wrist
3. Scale and angle the watch appropriately for the wrist
4. Maintain realistic lighting and shadows on the watch
5. The result should look like a real photograph`,
        belts: `You are an expert image editor. Add the belt from the second image around the person's waist in the first image.

CRITICAL INSTRUCTIONS:
1. Keep the person, their outfit (except waist area), pose, and background EXACTLY the same
2. Add the belt naturally around the waist area
3. The belt should look properly worn with the outfit
4. Maintain realistic lighting and shadows`,
        shoes: `You are an expert image editor. Replace or add the footwear from the second image onto the person's feet in the first image.

CRITICAL INSTRUCTIONS:
1. Keep the person, their outfit (except feet), pose, and background EXACTLY the same
2. Replace any existing footwear with the shoes from the second image
3. Scale and position the shoes correctly on both feet
4. Maintain realistic lighting, shadows, and perspective`,
        jewelry: `You are an expert image editor. Add the jewelry from the second image onto the person in the first image.

CRITICAL INSTRUCTIONS:
1. Keep the person, their outfit, pose, and background EXACTLY the same
2. Add the jewelry (necklace, earrings, bracelet, or ring) in the appropriate location
3. Scale the jewelry appropriately for the person
4. Maintain realistic lighting and reflections on the jewelry`,
        sunglasses: `You are an expert image editor. Add the sunglasses from the second image onto the person's face in the first image.

CRITICAL INSTRUCTIONS:
1. Keep the person, their outfit, pose, and background EXACTLY the same
2. Position the sunglasses naturally on the face
3. Scale to fit the face correctly
4. Maintain realistic reflections and shadows`,
        bags: `You are an expert image editor. Add the bag from the second image to the person in the first image.

CRITICAL INSTRUCTIONS:
1. Keep the person, their outfit, pose, and background EXACTLY the same
2. Position the bag naturally (on shoulder, in hand, or as appropriate for the bag type)
3. Scale the bag appropriately
4. Maintain realistic lighting and shadows`,
      };
      prompt = accessoryPrompts[accessoryType] || `Add the accessory from the second image to the person in the first image naturally, keeping everything else exactly the same.`;
    } else {
      prompt = `You are an expert virtual try-on AI. Your task is to create a photorealistic image of the person in the first image wearing the clothing item from the second image.

CRITICAL INSTRUCTIONS:
1. Keep the person's face, body shape, skin tone, and pose EXACTLY as shown in the first image
2. Replace ONLY their upper body clothing with the garment from the second image
3. The clothing must fit naturally on the person's body - adjust size, perspective, and wrinkles realistically
4. Maintain proper lighting, shadows, and color consistency
5. The result should look like a real photograph, not a collage or overlay
6. Keep the background and lower body clothing unchanged
7. Ensure natural cloth draping and body contours

Generate a single high-quality, photorealistic image showing the person wearing the new outfit.`;
    }

    console.log("Starting virtual try-on processing...");

    // Use Gemini's image generation model for virtual try-on
    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash-image-preview",
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              { type: "image_url", image_url: { url: humanImage } },
              { type: "image_url", image_url: { url: clothImage } }
            ]
          }
        ],
        modalities: ["image", "text"]
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI Gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ success: false, error: "Rate limit exceeded. Please wait a moment and try again." }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ success: false, error: "AI credits exhausted. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ success: false, error: "AI processing failed. Please try again." }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const result = await response.json();
    console.log("AI response received successfully");

    // Extract the generated image from the response
    const generatedImage = result.choices?.[0]?.message?.images?.[0]?.image_url?.url;
    
    if (!generatedImage) {
      console.error("No image in response:", JSON.stringify(result).slice(0, 500));
      return new Response(
        JSON.stringify({ success: false, error: "AI did not generate an image. Please try again with different images." }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log("Virtual try-on completed successfully");

    return new Response(
      JSON.stringify({ 
        success: true,
        resultImage: generatedImage 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error("Virtual try-on error:", error);
    return new Response(
      JSON.stringify({ success: false, error: error instanceof Error ? error.message : "Unknown error occurred" }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
