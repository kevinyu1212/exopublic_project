"use client";
import React from "react";
import Link from "next/link";
import { ChevronLeft, Camera } from "lucide-react";

export default function BlogEdit() {
  return (
    <main className="min-h-screen bg-[#050505] text-white p-12">
      <div className="max-w-3xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <Link href="/blog"><ChevronLeft className="w-8 h-8 cursor-pointer hover:text-[#adff2f]" /></Link>
          <button onClick={() => alert("저장되었습니다!")} className="bg-[#adff2f] text-black px-8 py-3 rounded-2xl font-black uppercase text-sm">Publish</button>
        </header>
        <div className="aspect-video bg-zinc-900 rounded-[3rem] border-2 border-dashed border-zinc-800 flex flex-col items-center justify-center gap-4 mb-12">
          <Camera className="w-12 h-12 text-zinc-700" />
          <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Upload Asset Photo</p>
        </div>
        <input type="text" placeholder="제목을 입력하세요" className="w-full bg-transparent text-5xl font-black outline-none border-b border-zinc-900 pb-8 focus:border-[#adff2f] transition-all" />
      </div>
    </main>
  );
}