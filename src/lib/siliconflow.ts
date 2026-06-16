import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";

interface GenerateImageParams {
  prompt: string;
  width?: number;
  height?: number;
  numImages?: number;
  engineId?: string;
}

interface GenerateResult {
  images: Array<{ url: string }>;
}

function saveBase64Image(base64: string): string {
  const buffer = Buffer.from(base64, "base64");
  const filename = `${uuidv4()}.png`;
  const dir = path.join(process.cwd(), "public", "generated");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, filename), buffer);
  return `/generated/${filename}`;
}

export async function generateImage(params: GenerateImageParams): Promise<GenerateResult> {
  const apiKey = process.env.SILICONFLOW_API_KEY;
  if (!apiKey) {
    throw new Error("SILICONFLOW_API_KEY not configured");
  }

  const engineId = params.engineId || "stable-diffusion-xl-1024-v1-0";

  const response = await fetch(`https://oa.api2d.net/sd/v1/generation/${engineId}/text-to-image`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      text_prompts: [{ text: params.prompt, weight: 1 }],
      cfg_scale: 7,
      height: params.height || 1024,
      width: params.width || 1024,
      samples: params.numImages || 1,
      steps: 30,
      style_preset: "photographic",
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`SD API error: ${response.status} ${errorText}`);
  }

  const data = await response.json();

  return {
    images: (data.artifacts || []).map((a: any) => ({
      url: saveBase64Image(a.base64),
    })),
  };
}

export const ASPECT_RATIOS = [
  { label: "1:1", value: "1024x1024" },
  { label: "16:9", value: "1344x768" },
  { label: "9:16", value: "768x1344" },
  { label: "3:2", value: "1216x832" },
  { label: "2:3", value: "832x1216" },
];

export const MODELS = [
  { label: "SDXL", value: "stable-diffusion-xl-1024-v1-0", badge: "推荐" },
  { label: "SD 1.6", value: "stable-diffusion-v1-6", badge: "快速" },
];

export const CREDITS_PER_GENERATION = 1;
export const DEFAULT_CREDITS = 30;
