"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const SAMPLE_IMAGES = [
  {
    id: "1",
    prompt: "一只毛茸茸的橘猫坐在咖啡馆窗边，午后阳光洒进来，胶片感，温暖色调",
    imageUrl: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=400&h=400&fit=crop",
    category: "宠物",
    ratio: "1:1",
    author: "Demo",
  },
  {
    id: "2",
    prompt: "赛博朋克城市夜景，霓虹灯，雨夜，反射在地面，未来城市，高细节",
    imageUrl: "https://images.unsplash.com/photo-1563089145-599997674d42?w=400&h=700&fit=crop",
    category: "概念艺术",
    ratio: "9:16",
    author: "Demo",
  },
  {
    id: "3",
    prompt: "极简日式卧室，浅色木家具，白墙，阳光透过百叶窗，宁静氛围",
    imageUrl: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=400&h=400&fit=crop",
    category: "室内设计",
    ratio: "1:1",
    author: "Demo",
  },
  {
    id: "4",
    prompt: "壮丽的山脉日落，金色阳光染红云层，松林剪影，超宽景，宏大",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
    category: "风景",
    ratio: "16:9",
    author: "Demo",
  },
  {
    id: "5",
    prompt: "一位穿着和服的女子站在樱花树下，柔光，梦幻，Ghibli风格",
    imageUrl: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop",
    category: "人像",
    ratio: "1:1",
    author: "Demo",
  },
  {
    id: "6",
    prompt: "未来主义建筑，白色曲线，玻璃幕墙，蓝天倒影，极简主义摄影",
    imageUrl: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=400&h=700&fit=crop",
    category: "建筑",
    ratio: "9:16",
    author: "Demo",
  },
];

export default function HomePage() {
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="font-semibold text-lg text-gray-900">AI-Image</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/login")}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              登录
            </button>
            <button
              onClick={() => router.push("/register")}
              className="px-5 py-2 text-sm font-medium text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-colors"
            >
              免费注册
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 pt-20 pb-16 text-center">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-4">
          AI 图片生成，触手可及
        </h1>
        <p className="text-lg text-gray-500 max-w-xl mx-auto mb-8">
          使用最新AI模型，输入文字即可生成高品质图片。人像、风景、设计、插画，无所不能。
        </p>
        <button
          onClick={() => router.push("/register")}
          className="px-8 py-3.5 text-base font-medium text-white bg-indigo-600 rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 hover:shadow-xl"
        >
          立即开始创作
        </button>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: "🎨", title: "多模型支持", desc: "FLUX、SD3.5、Kolors 等多款顶级模型可选" },
          { icon: "⚡", title: "快速生成", desc: "高效 API 调用，秒级出图，支持批量生成" },
          { icon: "🖼️", title: "多比例输出", desc: "支持 1:1、16:9、9:16 等多种比例" },
        ].map((f, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 text-center hover:shadow-md transition-shadow">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
            <p className="text-sm text-gray-500">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Gallery */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm text-indigo-600 font-medium mb-1">Make It Yours</p>
            <h2 className="text-2xl font-bold text-gray-900">精选作品</h2>
          </div>
          <button
            onClick={() => router.push("/register")}
            className="px-4 py-2 text-sm font-medium text-indigo-600 border border-indigo-200 rounded-xl hover:bg-indigo-50 transition-colors"
          >
            登录后体验 <span className="ml-1">→</span>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {SAMPLE_IMAGES.map((img) => (
            <div
              key={img.id}
              className="relative group cursor-pointer rounded-xl overflow-hidden bg-gray-100"
              onMouseEnter={() => setHoveredId(img.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ aspectRatio: img.ratio === "9:16" ? "9/16" : "1/1" }}
            >
              <img
                src={img.imageUrl}
                alt={img.prompt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-300 ${hoveredId === img.id ? "opacity-100" : "opacity-0"}`}>
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white text-xs line-clamp-2">{img.prompt}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-300">{img.category}</span>
                    <span className="text-xs text-gray-300">{img.ratio}</span>
                  </div>
                </div>
              </div>
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => router.push(`/generate?prompt=${encodeURIComponent(img.prompt)}`)}
                  className="px-3 py-1.5 text-xs font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700"
                >
                  做同款
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-400">
        <p>© 2026 AI-Image. 基于 API2D · SDXL 构建。</p>
      </footer>
    </div>
  );
}
