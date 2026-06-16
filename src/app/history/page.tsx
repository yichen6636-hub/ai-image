"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface ImageItem {
  id: string;
  prompt: string;
  imageUrl: string;
  aspectRatio: string;
  model: string;
  createdAt: string;
}

export default function HistoryPage() {
  const router = useRouter();
  const [images, setImages] = useState<ImageItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    fetch("/api/images/history", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => {
        setImages(data.images || []);
        setLoading(false);
      })
      .catch(() => {
        localStorage.removeItem("token");
        router.push("/login");
      });
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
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
                item.href === "/history"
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

      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 mb-8">历史记录</h1>

          {images.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 border border-gray-100 text-center">
              <div className="text-5xl mb-4">📋</div>
              <h3 className="font-semibold text-gray-900 mb-1">还没有生成记录</h3>
              <p className="text-sm text-gray-500 mb-4">去生成你的第一张图片吧</p>
              <button
                onClick={() => router.push("/generate")}
                className="px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors"
              >
                开始生图
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((img) => (
                <div
                  key={img.id}
                  className="bg-white rounded-xl border border-gray-100 overflow-hidden group cursor-pointer hover:shadow-md transition-shadow"
                >
                  <img
                    src={img.imageUrl}
                    alt={img.prompt}
                    className="w-full object-cover"
                    style={{ aspectRatio: img.aspectRatio === "9:16" ? "9/16" : "1/1" }}
                  />
                  <div className="p-3">
                    <p className="text-xs text-gray-600 line-clamp-2">{img.prompt}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-400">{img.aspectRatio}</span>
                      <span className="text-xs text-gray-400">
                        {new Date(img.createdAt).toLocaleDateString("zh-CN")}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
