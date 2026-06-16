import { NextRequest, NextResponse } from "next/server";
import { hashPassword, signToken } from "@/lib/auth";
import { createUser, findUserByEmail } from "@/lib/db";
import { v4 as uuidv4 } from "uuid";
import { DEFAULT_CREDITS } from "@/lib/siliconflow";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password || password.length < 6) {
      return NextResponse.json({ error: "邮箱和密码必填，密码至少6位" }, { status: 400 });
    }

    if (findUserByEmail(email)) {
      return NextResponse.json({ error: "该邮箱已注册" }, { status: 409 });
    }

    const user = {
      id: uuidv4(),
      email,
      password: hashPassword(password),
      credits: DEFAULT_CREDITS,
      createdAt: new Date().toISOString(),
      totalGenerated: 0,
    };

    createUser(user);

    const token = signToken({ userId: user.id, email: user.email });

    return NextResponse.json({
      token,
      user: { id: user.id, email: user.email, credits: user.credits },
    });
  } catch (error) {
    return NextResponse.json({ error: "注册失败" }, { status: 500 });
  }
}
