"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Search, ShoppingCart, Heart, ChevronLeft } from "lucide-react";

export default function Marketplace() {
  const [activeTab, setActiveTab] = useState("전체상품");
  const products = [
    { id: 1, name: "크레스티드 게코 아잔틱 릴리", price: "2,500,000", review: 12, liked: 45, tag: "BEST" },
    { id: 2, name: "레오파드 게코 블랙나이트", price: "1,800,000", review: 8, liked: 32, tag: "NEW" },
    { id: 3, name: "비바리움 전용 이끼 팩", price: "12,000", review: 89, liked: 120, tag: "" },
    { id: 4, name: "하이엔드 트라이 컬러 릴리", price: "3,200,000", review: 4, liked: 18, tag: "HOT" },
  ];

  return (
    <main className="min-h-screen bg-[#f8f8f8] text-[#111]">
      <header className="bg-zinc-950 text-white pt-12 pb-8 px-8">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Link href="/"><div className="flex items-center gap-4 cursor-pointer hover:text-[#adff2f] transition-all font-black italic"><ChevronLeft /> PLANTIMAL X EXO</div></Link>
          <div className="flex gap-4">
            <div className="relative"><input type="text" placeholder="Search..." className="bg-zinc-900 border border-zinc-800 rounded-full py-2 px-6 pl-10 text-xs w-48 focus:border-[#adff2f] outline-none" /><Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-500" /></div>
            <button className="p-3 bg-zinc-900 rounded-full hover:text-[#adff2f] transition-all"><ShoppingCart className="w-5 h-5" /></button>
          </div>
        </div>
      </header>
      <nav className="sticky top-0 bg-white border-b border-zinc-200 z-40">
        <div className="max-w-6xl mx-auto px-4 flex overflow-x-auto">
          {["전체상품", "게코", "비바리움", "식물/유목", "사육용품"].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-5 text-sm font-bold border-b-2 ${activeTab === tab ? "border-zinc-900 text-zinc-900" : "border-transparent text-zinc-400 hover:text-zinc-600"}`}>{tab}</button>
          ))}
        </div>
      </nav>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8 border-b border-zinc-200 pb-4"><p className="text-sm font-bold">전체상품 <span className="bg-black text-[#adff2f] px-2 py-0.5 rounded ml-1">4</span></p></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
          {products.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <Link href="/market/auction/1">
                <div className="aspect-square bg-zinc-100 rounded-lg overflow-hidden relative mb-4 flex items-center justify-center text-zinc-300 font-black italic group-hover:scale-105 transition-all">IMAGE</div>
              </Link>
              <div className="space-y-1">
                <h3 className="text-[13px] text-zinc-700 font-medium group-hover:underline">{item.name}</h3>
                <p className="text-lg font-black">{item.price}원</p>
                <div className="flex gap-2 text-[10px] font-bold text-zinc-400"><span>리뷰 {item.review}</span><span>찜 {item.liked}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}