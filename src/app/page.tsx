"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Search, Bell, LogIn, MessageSquare, PlusSquare, TrendingUp, ChevronRight, ShoppingBag, BarChart3, Globe, Grid, List, MoreHorizontal, Heart, Bookmark, Share2 } from "lucide-react";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  return (
    <main className="min-h-screen bg-[#050505] text-[#fafafa] font-sans pb-20">
      {/* 1. 충우 스타일: 상단 유틸리티 띠지 */}
      <div className="bg-[#0a0a0a] border-b border-zinc-900 py-2 px-8">
        <div className="max-w-[1400px] mx-auto flex justify-between text-[10px] font-black uppercase tracking-widest text-zinc-600">
          <div className="flex gap-6"><span>Notice: 서버 점검 안내</span><span>Event: 4월 경매 일정</span></div>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer">Login</span>
            <span className="hover:text-white cursor-pointer">Join</span>
            <span className="text-[#adff2f]">Live: 1,240 Traders</span>
          </div>
        </div>
      </div>

      {/* 2. 메인 네비게이션 */}
      <nav className="border-b border-zinc-900 bg-black/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link href="/"><h1 className="text-2xl font-black italic tracking-tighter text-[#adff2f] cursor-pointer">EXOPUBLIC</h1></Link>
            <div className="hidden lg:flex gap-8 text-[11px] font-black uppercase tracking-widest text-zinc-500">
              <Link href="/market"><span className="hover:text-white cursor-pointer">Market</span></Link>
              <Link href="/blog"><span className="hover:text-white cursor-pointer">Exo-Log</span></Link>
              <Link href="/finance"><span className="hover:text-white cursor-pointer">Finance</span></Link>
              <span className="hover:text-white cursor-pointer">Community</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden xl:block">
              <input type="text" className="bg-zinc-900 border border-zinc-800 rounded-lg py-2 px-4 pl-10 text-xs w-64 outline-none focus:border-[#adff2f]" placeholder="Search Everything..." />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-500" />
            </div>
            <button onClick={() => setShowLoginModal(true)} className="p-2 hover:text-[#adff2f]"><LogIn className="w-5 h-5"/></button>
          </div>
        </div>
      </nav>

      <div className="max-w-[1400px] mx-auto px-8 py-10 grid grid-cols-12 gap-10">
        
        {/* L-SIDE: 충우 스타일 사이드 메뉴 */}
        <aside className="col-span-2 hidden xl:block space-y-8">
          <div className="space-y-2">
            <h4 className="text-[10px] font-black text-zinc-700 uppercase tracking-widest border-b border-zinc-900 pb-2">Category</h4>
            <ul className="text-xs font-bold text-zinc-500 space-y-3 pt-2">
              <li className="hover:text-[#adff2f] cursor-pointer flex justify-between"><span>Crested Gecko</span><ChevronRight className="w-3 h-3"/></li>
              <li className="hover:text-[#adff2f] cursor-pointer flex justify-between"><span>Leopard Gecko</span><ChevronRight className="w-3 h-3"/></li>
              <li className="hover:text-[#adff2f] cursor-pointer flex justify-between"><span>Vivarium Art</span><ChevronRight className="w-3 h-3"/></li>
              <li className="hover:text-[#adff2f] cursor-pointer flex justify-between"><span>Feeding Kit</span><ChevronRight className="w-3 h-3"/></li>
            </ul>
          </div>
          <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
            <p className="text-[10px] font-black text-[#adff2f] mb-2 uppercase">My Asset</p>
            <p className="text-lg font-black italic">₩ 0</p>
            <button className="w-full mt-4 bg-zinc-800 py-2 rounded-lg text-[9px] font-black uppercase hover:bg-[#adff2f] hover:text-black transition-all">Deposit</button>
          </div>
        </aside>

        {/* CENTER: 메인 컨텐츠 (인스타 스토리 + 히어로 + 게시판) */}
        <div className="col-span-12 xl:col-span-10 space-y-16">
          
          {/* 인스타 스타일 스토리 바 */}
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-2">
            {[1,2,3,4,5,6,7,8].map(i => (
              <div key={i} className="flex flex-col items-center gap-2 flex-shrink-0 cursor-pointer group">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#adff2f] to-zinc-800 p-[2px] group-hover:scale-105 transition-transform">
                  <div className="w-full h-full bg-black rounded-full border-2 border-black flex items-center justify-center text-[10px] font-black italic text-zinc-800">BIO_{i}</div>
                </div>
                <span className="text-[9px] font-bold text-zinc-600 uppercase">User_{i}</span>
              </div>
            ))}
          </div>

          {/* 메인 히어로 배너 */}
          <section className="bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 rounded-[3rem] p-16 relative overflow-hidden group">
            <div className="relative z-10">
              <span className="text-[#adff2f] text-[10px] font-black tracking-[.3em] uppercase">Premier Reptile Exchange</span>
              <h2 className="text-7xl font-black italic tracking-tighter mt-4 mb-8 leading-none">BUILD YOUR<br/>VIVARIUM ASSET.</h2>
              <div className="flex gap-4">
                <Link href="/market"><button className="bg-white text-black px-10 py-4 rounded-xl font-black uppercase text-xs hover:bg-[#adff2f] transition-all">Market Open</button></Link>
                <Link href="/blog/edit"><button className="bg-zinc-800 text-white px-10 py-4 rounded-xl font-black uppercase text-xs hover:bg-zinc-700">Write Log</button></Link>
              </div>
            </div>
            <div className="absolute right-[-5%] bottom-[-10%] text-[15rem] font-black italic text-zinc-800/10 select-none">EXO</div>
          </section>

          {/* 충우 스타일 하단 다중 게시판 + 네이버 블로그형 리스트 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* 좌측: Exo-Log (블로그형 본문 요약 리스트) */}
            <div className="space-y-8">
              <div className="flex justify-between items-end border-b border-zinc-900 pb-4">
                <h3 className="text-xl font-black italic tracking-tighter uppercase text-[#adff2f]">Latest Exo-Log</h3>
                <Link href="/blog"><span className="text-[10px] font-bold text-zinc-600 hover:text-white cursor-pointer uppercase">View All</span></Link>
              </div>
              {[1, 2, 3].map(i => (
                <article key={i} className="flex gap-6 group cursor-pointer">
                  <div className="w-32 h-32 bg-zinc-900 rounded-2xl flex-shrink-0 border border-zinc-800 group-hover:border-[#adff2f]/50 transition-all overflow-hidden flex items-center justify-center text-zinc-800 font-black italic text-xs">IMAGE</div>
                  <div className="flex flex-col justify-center py-1">
                    <h4 className="text-lg font-black group-hover:text-[#adff2f] transition-colors leading-tight mb-2">하이엔드 개체 사육 및 가치 평가 데이터 #{i}</h4>
                    <p className="text-xs text-zinc-500 line-clamp-2 font-medium leading-relaxed">네이버 블로그 스타일의 본문 미리보기입니다. 이곳에 작성된 로그의 핵심 내용이 요약되어 노출됩니다...</p>
                    <div className="flex gap-4 mt-3 text-[10px] font-black text-zinc-700 uppercase"><span>Avalanche</span><span>22m ago</span></div>
                  </div>
                </article>
              ))}
            </div>

            {/* 우측: Market Board (플랜티멀 스타일의 그리드 축소판) */}
            <div className="space-y-8">
              <div className="flex justify-between items-end border-b border-zinc-900 pb-4">
                <h3 className="text-xl font-black italic tracking-tighter uppercase">New Assets</h3>
                <Link href="/market"><span className="text-[10px] font-bold text-zinc-600 hover:text-white cursor-pointer uppercase">Market</span></Link>
              </div>
              <div className="grid grid-cols-2 gap-6">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="group cursor-pointer">
                    <div className="aspect-square bg-zinc-900 rounded-2xl border border-zinc-800 mb-3 flex items-center justify-center text-zinc-800 font-black italic text-xs group-hover:border-[#adff2f]/30">ASSET</div>
                    <h5 className="text-[11px] font-bold text-zinc-400 truncate">Premium Gecko Lineup #{i}</h5>
                    <p className="text-sm font-black mt-1">₩ 1,200,000</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-[100] flex items-center justify-center p-6 text-center">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md rounded-[3rem] p-12">
            <h3 className="text-3xl font-black italic mb-10 text-[#adff2f]">ACCESS PORTAL</h3>
            <button onClick={() => { setIsLoggedIn(true); setShowLoginModal(false); }} className="w-full bg-[#adff2f] text-black py-4 rounded-xl font-black uppercase text-xs">Login</button>
            <button onClick={() => setShowLoginModal(false)} className="mt-4 text-zinc-600 text-[10px] font-black uppercase tracking-widest">Close</button>
          </div>
        </div>
      )}
    </main>
  );
}