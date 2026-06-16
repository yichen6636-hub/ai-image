"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RechargePage() {
  const router = useRouter();
  const [amount, setAmount] = useState(10);

  const packages = [
    { amount: 10, price: "¥1.00", desc: "10 积分" },
    { amount: 50, price: "¥5.00", desc: "50 积分" },
    { amount: 100, price: "¥10.00", desc: "100 积分" },
    { amount: 500, price: "¥50.00", desc: "500 积分" },
  ];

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
            { label: "充值", href: "/recharge", icon: "💳" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                item.href === "/recharge"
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
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">充值积分</h1>
          <p className="text-gray-500 text-sm mb-8">选择充值金额，扫码支付后自动到账</p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {packages.map((pkg) => (
              <button
                key={pkg.amount}
                onClick={() => setAmount(pkg.amount)}
                className={`p-6 rounded-2xl border-2 text-center transition-all ${
                  amount === pkg.amount
                    ? "border-indigo-500 bg-indigo-50"
                    : "border-gray-100 bg-white hover:border-indigo-200"
                }`}
              >
                <p className="text-2xl font-bold text-gray-900">{pkg.price}</p>
                <p className="text-sm text-gray-500 mt-1">{pkg.desc}</p>
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <h2 className="font-semibold text-gray-900 mb-4">扫码支付</h2>
            <div className="w-48 h-48 mx-auto bg-gray-100 rounded-xl flex items-center justify-center mb-4">
              <span className="text-gray-400 text-sm">请上传你的收款码</span>
            </div>
            <p className="text-sm text-gray-500 mb-2">使用微信/支付宝扫码付款</p>
            <p className="text-xs text-gray-400">付款后联系客服手动充值，或上传你的支付平台 API Key 自动到账</p>
          </div>
        </div>
      </main>
    </div>
  );
}
