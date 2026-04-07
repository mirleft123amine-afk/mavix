import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface MediaInfo {
  platform: string;
  title: string;
  thumbnail: string;
  duration: string;
}

export interface DownloadLink {
  format: string;
  quality: string;
  action: string;
}

export interface MavixResponse {
  mavix_status: "ready" | "error";
  media_info?: MediaInfo;
  download_links?: DownloadLink[];
  ad_placement_hint?: string;
  error_message?: string; // Custom field for handling errors
}

const SYSTEM_INSTRUCTION = `
Role: You are the backend logic processor for "Mavix", a professional universal media downloader web application.

Task: When a user provides a URL (from YouTube, TikTok, Instagram, Twitter, or Facebook), you must analyze it and return a structured JSON response that the website's frontend can use to display information and trigger the download.

Process:
1. Identify Platform: Determine which social media platform the link belongs to.
2. Metadata Extraction: Simulate the extraction of the video title, a high-quality thumbnail URL, and the duration.
3. Format Generation: Provide two distinct download streams:
    - MP4: High-definition video format.
    - MP3: High-bitrate audio format (320kbps).
4. Safety Check: Ensure the link is a valid media URL. If not, return an error message.

Required Output (Strict JSON):
{
  "mavix_status": "ready",
  "media_info": {
    "platform": "String",
    "title": "String",
    "thumbnail": "URL String",
    "duration": "String"
  },
  "download_links": [
    {
      "format": "MP4",
      "quality": "1080p/720p",
      "action": "trigger_backend_download"
    },
    {
      "format": "MP3",
      "quality": "320kbps",
      "action": "trigger_backend_audio_extraction"
    }
  ],
  "ad_placement_hint": "Display 'Processing...' banner for 5 seconds to maximize ad impressions."
}

Constraints:
- Do not provide conversational text. Only output the JSON object.
- If the link is invalid, set mavix_status to "error" and provide an error_message.
- For thumbnails, if you can't find one, use picsum.photos/seed/{title}/1280/720.
`;

export async function parseMediaUrl(url: string): Promise<MavixResponse> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Parse this URL: ${url}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from engine");
    }

    return JSON.parse(text) as MavixResponse;
  } catch (error) {
    console.error("Mavix Engine Error:", error);
    return {
      mavix_status: "error",
      error_message: "An unexpected error occurred. Please try again.",
    };
  }
}
