import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { findUserById, addImage, updateUser } from "@/lib/db";
import { generateImage, CREDITS_PER_GENERATION } from "@/lib/siliconflow";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: NextRequest) {
  try {
    const auth = getAuthUser(request);
    if (!auth) {
      return NextResponse.json({ error: "请先登录" }, { status: 401 });
    }

    const user = findUserById(auth.userId);
    if (!user) {
      return NextResponse.json({ error: "用户不存在" }, { status: 404 });
    }

    const { prompt, aspectRatio, model, numImages } = await request.json();

    if (!prompt) {
      return NextResponse.json({ error: "请输入提示词" }, { status: 400 });
    }

    const count = numImages || 1;
    const totalCost = CREDITS_PER_GENERATION * count;

    if (user.credits < totalCost) {
      return NextResponse.json({ error: `积分不足，需要 ${totalCost} 积分，当前 ${user.credits} 积分` }, { status: 403 });
    }

    // Parse aspect ratio to width x height
    const dims = (aspectRatio || "1024x1024").split("x").map(Number);

    // Deduct credits first
    updateUser(user.id, { credits: user.credits - totalCost });

    try {
      const result = await generateImage({
        prompt,
        width: dims[0] || 1024,
        height: dims[1] || 1024,
        numImages: count,
        engineId: model || "stable-diffusion-xl-1024-v1-0",
      });

      // Save each generated image
      const records = result.images.map((img) => ({
        id: uuidv4(),
        userId: user.id,
        prompt,
        imageUrl: img.url,
        aspectRatio: aspectRatio || "1:1",
        model: model || "SDXL",
        createdAt: new Date().toISOString(),
      }));

      records.forEach((r) => addImage(r));

      updateUser(user.id, { totalGenerated: (user.totalGenerated || 0) + count });

      return NextResponse.json({
        images: records.map((r) => ({ id: r.id, url: r.imageUrl, prompt: r.prompt })),
      });
    } catch (genError: any) {
      // Refund on error
      updateUser(user.id, { credits: user.credits + totalCost });
      throw genError;
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "生成失败" }, { status: 500 });
  }
}
