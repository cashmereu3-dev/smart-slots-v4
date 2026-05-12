import { GoogleGenAI } from "@google/genai";

let ai: GoogleGenAI | null = null;

export function getAI() {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is missing. Smart AI features will be limited.");
      return null;
    }
    ai = new GoogleGenAI({ apiKey });
  }
  return ai;
}

export async function analyzeMediaContent(fileData: string, mimeType: string) {
  const genAI = getAI();
  if (!genAI) return null;

  try {
    const response = await genAI.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{
        parts: [
          { text: `Analyze this media for a professional vertical business (Salon, Tattoo, Fitness, Real Estate, Photography, etc.). 
          Provide a structured analysis in JSON format including:
          - category (e.g., "Haircut", "Nail Art", "Tattoo", "Luxury Real Estate", "Fitness Transformation")
          - quality_score (integer 0-100)
          - lighting_status (string: e.g. "Low Light", "Diffused", "High Contrast")
          - vertical_highlights (array of specific artistic/technical/architectural achievements detected)
          - enhancement_tips (array of suggestions to improve colors/lighting/composition)
          - cropping_guide (instructions for 9:16 social focus or wide-angle architectural focus)
          - viral_style (trending aesthetic it fits, e.g. "Minimal/Clean", "Gritty/Industrial", "Soft/Organic")
          - brief_summary (a professional 1-sentence description)` },
          { inlineData: { data: fileData.split(',')[1], mimeType } }
        ]
      }],
      config: { responseMimeType: "application/json" }
    });

    return response.text;
  } catch (error) {
    console.error("Media Analysis Error:", error);
    return null;
  }
}

export async function generateSocialContent(
  analysis: string, 
  format: 'REEL' | 'STORY' | 'POST' | 'TIKTOK' | 'SHORTS',
  options: { tone?: string; language?: string; count?: number } = {}
) {
  const genAI = getAI();
  if (!genAI) return null;

  const promptMap = {
    REEL: "Generate an Instagram Reel storyboard: cinematic cuts, transitions, captions, and trending audio suggestions.",
    STORY: "Generate an Instagram Story layout: animated text, engagement polls, and booking CTAs.",
    POST: "Generate a high-engagement Instagram/Facebook post with strategic formatting.",
    TIKTOK: "Generate a TikTok script: viral hook, fast-paced transitions, text-to-speech cues, and community-driven hashtags.",
    SHORTS: "Generate a YouTube Shorts outline: title optimization, quick-info pacing, and subscriber conversion hook."
  };

  const { tone = 'Professional & Luxurious', language = 'English', count = 3 } = options;

  try {
    const response = await genAI.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{
        parts: [{ 
          text: `Analysis: ${analysis}. 
          Platform Task: ${promptMap[format]}. 
          Tone: ${tone}. 
          Language: ${language}.
          Requirement: Detect the service category automatically based on the analysis.
          Output: Return a JSON object with:
          - category (the detected service type)
          - variations (an array of ${count} different caption/hook options)
          - strategy (platform-specific posting advice)
          - hashtags (array of 15 trending tags)
          - visual_cues (array of directions for editing)
          - best_posting_time (AI-predicted window for max reach)`
        }]
      }],
      config: { responseMimeType: "application/json" }
    });

    return response.text;
  } catch (error) {
    console.error("Content Generation Error:", error);
    return null;
  }
}
