"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Heart, MessageCircle, PlusCircle, ChevronLeft, Grid, List, Bookmark, Share2 } from "lucide-react";

export default function ExoLog() {
  const [viewMode, setViewMode] = useState("grid");
  const logs = [
    { id: 1, title: "아잔틱 릴리화이트 해칭 리포트", content: "이번 시즌 기대했던 조합의 결과입니다...", author: "Avalanche", likes: 124, comments: 18, time: "2시간 전" },
    { id: 2, title: "비바리움 자동화 시스템 구축 가이드", content: "라즈베리 파이를 이용한 설정법...", author: "Eco_Viv", likes: 89, comments: 24, time: "5시간 전" }
  ];

  return (
    <main className="min-h-screen bg-[#050505] text-white pb-20">
      <nav className="border-b border-zinc-900 bg-black/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/"><div className="flex items-center gap-2 cursor-pointer hover:text-[#adff2f] font-black italic text-sm"><ChevronLeft /> BACK</div></Link>
          <h2 className="text-2xl font-black italic tracking-tighter text-[#adff2f]">EXO-LOG</h2>
          <Link href="/blog/edit"><PlusCircle className="w-6 h-6 text-zinc-500 hover:text-[#adff2f] cursor-pointer" /></Link>
        </div>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex gap-6 overflow-x-auto mb-12 pb-6 border-b border-zinc-900">
          {[1,2,3,4,5].map(i => <div key={i} className="flex flex-col items-center gap-2 flex-shrink-0"><div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#adff2f] to-zinc-800 p-1"><div className="w-full h-full bg-black rounded-full border-2 border-black" /></div><span className="text-[10px] text-zinc-500 font-bold">BREEDER_{i}</span></div>)}
        </div>
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500">Latest Activity</h3>
          <div className="flex gap-2 bg-zinc-900 p-1 rounded-lg">
            <Grid className={`w-6 h-6 p-1 cursor-pointer ${viewMode === "grid" ? "text-[#adff2f] bg-zinc-800 rounded" : "text-zinc-600"}`} onClick={() => setViewMode("grid")} />
            <List className={`w-6 h-6 p-1 cursor-pointer ${viewMode === "list" ? "text-[#adff2f] bg-zinc-800 rounded" : "text-zinc-600"}`} onClick={() => setViewMode("list")} />
          </div>
        </div>
        <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 gap-8" : "space-y-12"}>
          {logs.map(log => (
            <article key={log.id} className="bg-zinc-900/20 border border-zinc-900 rounded-[2.5rem] overflow-hidden group hover:border-zinc-700 transition-all">
              <div className="aspect-square bg-zinc-900 flex items-center justify-center text-zinc-800 font-black italic text-5xl">LOG_PIC</div>
              <div className="p-8">
                <div className="flex justify-between text-[10px] font-black text-[#adff2f] mb-4 uppercase"><span>{log.author}</span><span>{log.time}</span></div>
                <h4 className="text-xl font-black mb-3 group-hover:text-[#adff2f] transition-colors cursor-pointer">{log.title}</h4>
                <p className="text-sm text-zinc-500 line-clamp-2 mb-6 font-medium leading-relaxed">{log.content}</p>
                <div className="flex justify-between pt-6 border-t border-zinc-900">
                  <div className="flex gap-6"><Heart className="w-5 h-5 text-zinc-500 hover:text-[#ff4b4b]" /><MessageCircle className="w-5 h-5 text-zinc-500 hover:text-white" /></div>
                  <div className="flex gap-4"><Bookmark className="w-5 h-5 text-zinc-600" /><Share2 className="w-5 h-5 text-zinc-600" /></div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}