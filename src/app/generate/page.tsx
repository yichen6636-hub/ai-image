"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const ASPECT_RATIOS = [
  { label: "1:1", value: "1024x1024" },
  { label: "16:9 横版", value: "1792x1024" },
  { label: "9:16 竖版", value: "1024x1792" },
];

const MODELS = [
  { label: "FLUX.1-dev", value: "dall-e-3", badge: "推荐" },
  { label: "FLUX.1-schnell", value: "", badge: "快速" },
  { label: "SD 3.5 Large", value: "", badge: "高质量" },
  { label: "Kolors", value: "", badge: "鲜艳" },
];

export default function GeneratePage({ searchParams }: { searchParams?: { prompt?: string } }) {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");
  const [aspectRatio, setAspectRatio] = useState("1024x1024");
  const [model, setModel] = useState("stable-diffusion-xl-1024-v1-0");
  const [numImages, setNumImages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<Array<{ id: string; url: string; prompt: string }>>([]);
  const [error, setError] = useState("");
  const [credits, setCredits] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      const p = (searchParams?.prompt) || "";
      if (p) sessionStorage.setItem("pendingPrompt", p);
      router.push("/login");
      return;
    }
    const pendingPrompt = sessionStorage.getItem("pendingPrompt");
    if (pendingPrompt) {
      setPrompt(decodeURIComponent(pendingPrompt));
      sessionStorage.removeItem("pendingPrompt");
    } else if (searchParams?.prompt) {
      setPrompt(decodeURIComponent(searchParams.prompt));
    }
    fetch("/api/user/stats", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => setCredits(d.credits || 0))
      .catch(() => {});
  }, [router, searchParams]);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) return;

    setError("");
    setLoading(true);
    const token = localStorage.getItem("token");
    if (!token) { router.push("/login"); return; }

    try {
      const res = await fetch("/api/images/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ prompt: prompt.trim(), aspectRatio, model, numImages }),
      });

      const data = await res.json();
      if (!res.ok) { setError(data.error); return; }

      setImages(data.images);
      setCredits((prev) => Math.max(0, prev - 1 * numImages));
    } catch {
      setError("生成失败，请重试");
    } finally {
      setLoading(false);
    }
  }

  function getRatioLabel(value: string) {
    const found = ASPECT_RATIOS.find((r) => r.value === value);
    return found ? found.label : value;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-60 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-100">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">AI</span>
            </div>
            <span className="font-semibold text-gray-900">AI-Image</span>
          </Link>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {[
            { label: "总览", href: "/dashboard", icon: "📊" },
            { label: "开始生图", href: "/generate", icon: "🎨" },
            { label: "历史记录", href: "/history", icon: "📋" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                item.href === "/generate"
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">开始生图</h1>
              <p className="text-sm text-gray-500 mt-1">积分余额：{credits}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Input Panel */}
            <div className="lg:col-span-1">
              <form onSubmit={handleGenerate} className="bg-white rounded-2xl p-6 border border-gray-100 space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">提示词</label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="描述你想生成的图片..."
                    rows={4}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">图片比例</label>
                  <div className="grid grid-cols-3 gap-2">
                    {ASPECT_RATIOS.map((ratio) => (
                      <button
                        key={ratio.value}
                        type="button"
                        onClick={() => setAspectRatio(ratio.value)}
                        className={`px-3 py-2 text-sm font-medium rounded-lg border transition-colors ${
                          aspectRatio === ratio.value
                            ? "bg-indigo-50 border-indigo-300 text-indigo-700"
                            : "border-gray-200 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {ratio.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">模型</label>
                  <div className="space-y-2">
                    {MODELS.map((m) => (
                      <button
                        key={m.value}
                        type="button"
                        onClick={() => setModel(m.value)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg border transition-colors ${
                          model === m.value
                            ? "bg-indigo-50 border-indigo-300 text-indigo-700"
                            : "border-gray-200 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span>{m.label}</span>
                        {m.badge && (
                          <span className="text-xs px-1.5 py-0.5 bg-gray-100 rounded text-gray-500">{m.badge}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">生成数量</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setNumImages(n)}
                        className={`w-10 h-10 text-sm font-medium rounded-lg border transition-colors ${
                          numImages === n
                            ? "bg-indigo-50 border-indigo-300 text-indigo-700"
                            : "border-gray-200 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">每次消耗 {1 * numImages} 积分</p>
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl">{error}</div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                >
                  {loading ? "生成中..." : "生成图片"}
                </button>
              </form>
            </div>

            {/* Results Panel */}
            <div className="lg:col-span-2">
              {loading && (
                <div className="bg-white rounded-2xl p-12 border border-gray-100 text-center">
                  <div className="animate-spin w-10 h-10 border-2 border-indigo-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                  <p className="text-gray-500">正在生成图片，请稍候...</p>
                  <p className="text-xs text-gray-400 mt-2">使用模型：{MODELS.find((m) => m.value === model)?.label || model}</p>
                </div>
              )}

              {!loading && images.length === 0 && (
                <div className="bg-white rounded-2xl p-12 border border-gray-100 text-center">
                  <div className="text-5xl mb-4">🎨</div>
                  <h3 className="font-semibold text-gray-900 mb-1">开始你的创作</h3>
                  <p className="text-sm text-gray-500">输入提示词，选择参数，点击生成</p>
                </div>
              )}

              {!loading && images.length > 0 && (
                <div>
                  <div className="grid grid-cols-2 gap-4">
                    {images.map((img) => (
                      <div key={img.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                        <img src={img.url} alt={img.prompt} className="w-full object-cover" style={{ aspectRatio }} />
                        <div className="p-3">
                          <p className="text-xs text-gray-500 line-clamp-2">{img.prompt}</p>
                          <p className="text-xs text-gray-400 mt-1">{getRatioLabel(aspectRatio)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
