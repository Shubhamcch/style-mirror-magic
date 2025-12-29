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
    const { humanImage, clothImage } = await req.json();

    if (!humanImage || !clothImage) {
      console.error("Missing images:", { hasHuman: !!humanImage, hasCloth: !!clothImage });
      return new Response(
        JSON.stringify({ error: "Both human image and cloth image are required" }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY not configured");
      return new Response(
        JSON.stringify({ error: "AI service not configured" }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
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
              {
                type: "text",
                text: `You are an expert virtual try-on AI. Your task is to create a photorealistic image of the person in the first image wearing the clothing item from the second image.

CRITICAL INSTRUCTIONS:
1. Keep the person's face, body shape, skin tone, and pose EXACTLY as shown in the first image
2. Replace ONLY their upper body clothing with the garment from the second image
3. The clothing must fit naturally on the person's body - adjust size, perspective, and wrinkles realistically
4. Maintain proper lighting, shadows, and color consistency
5. The result should look like a real photograph, not a collage or overlay
6. Keep the background and lower body clothing unchanged
7. Ensure natural cloth draping and body contours

Generate a single high-quality, photorealistic image showing the person wearing the new outfit.`
              },
              {
                type: "image_url",
                image_url: {
                  url: humanImage
                }
              },
              {
                type: "image_url",
                image_url: {
                  url: clothImage
                }
              }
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
          JSON.stringify({ error: "Rate limit exceeded. Please wait a moment and try again." }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ error: "AI processing failed. Please try again." }),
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
        JSON.stringify({ error: "AI did not generate an image. Please try again with different images." }),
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
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error occurred" }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
