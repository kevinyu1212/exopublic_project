"use client";
import React from "react";
import Link from "next/link";
import { ChevronLeft, BarChart3, TrendingUp } from "lucide-react";

export default function Finance() {
  return (
    <main className="min-h-screen bg-[#050505] text-white p-12">
      <div className="max-w-5xl mx-auto">
        <Link href="/"><div className="flex items-center gap-2 mb-12 cursor-pointer hover:text-[#adff2f] transition-all font-black italic"><ChevronLeft/> DASHBOARD</div></Link>
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-[3rem] p-12 mb-8">
          <h1 className="text-5xl font-black italic mb-8 uppercase tracking-tighter text-[#adff2f]">Asset Analysis</h1>
          <div className="grid grid-cols-2 gap-12">
            <div><p className="text-zinc-500 font-bold uppercase text-xs mb-2">Total Holdings</p><p className="text-4xl font-black">₩ 12,450,000</p></div>
            <div><p className="text-zinc-500 font-bold uppercase text-xs mb-2">Market Yield</p><p className="text-4xl font-black text-[#adff2f]">+12.4%</p></div>
          </div>
        </div>
      </div>
    </main>
  );
}