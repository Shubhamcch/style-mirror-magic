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
      // Universal accessory prompt that works regardless of category mismatch
      prompt = `You are an expert image editor specializing in fashion and accessories. Your task is to add the accessory shown in the second image onto the person in the first image.

CRITICAL INSTRUCTIONS:
1. IDENTIFY what accessory is in the second image (could be sunglasses, watch, jewelry, shoes, belt, bag, hat, scarf, or any other accessory)
2. ADD that accessory naturally to the appropriate location on the person:
   - Sunglasses/glasses → on the face
   - Watch/bracelet → on the wrist
   - Necklace/chain → around the neck
   - Earrings → on the ears
   - Ring → on a finger
   - Belt → around the waist
   - Shoes/footwear → on the feet
   - Bag/purse → being held or on shoulder
   - Hat/cap → on the head
   - Scarf → around the neck/shoulders
3. Keep the person, their existing outfit, pose, and background EXACTLY the same
4. Scale and position the accessory naturally for the person's body
5. Maintain realistic lighting, shadows, and reflections
6. The result must look like a real photograph, not an overlay

IMPORTANT: Always generate the edited image regardless of what accessory is provided. Do not refuse or ask for clarification - just add the accessory from the second image to the person in the first image.`;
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
