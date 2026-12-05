"use client";

import * as React from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { getFeaturedItems } from "@/lib/menu/selectors";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const container = React.useRef<HTMLDivElement>(null);
  const featured = getFeaturedItems();

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.1 });

    // 1. Cinematic Image Reveal (Camera Pull Focus)
    tl.fromTo(
      ".hero-image-wrapper",
      { scale: 1.15, opacity: 0, filter: "blur(12px)" },
      { scale: 1, opacity: 1, filter: "blur(0px)", duration: 2, ease: "power3.out" },
      0
    );

    // 2. Editorial Text Mask Reveal (Slides up from an invisible floor)
    tl.fromTo(
      ".hero-word",
      { yPercent: 120, skewY: 4 },
      { yPercent: 0, skewY: 0, duration: 1.6, stagger: 0.15, ease: "expo.out" },
      0.4
    );

    // 3. Orange CTA Button pop
    tl.fromTo(
      ".hero-cta",
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.5)", force3D: true },
      1.2
    );

    // --- SCROLL ANIMATIONS --- //
    
    // 1. The Typography Parting (Overlapping Action)
    gsap.to(".hero-word-left", {
      xPercent: -50,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      }
    });

    gsap.to(".hero-word-right", {
      xPercent: 50,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      }
    });

    // 2. The Cinematic Camera Push (Parallax Depth)
    gsap.to(".hero-image-scroll", {
      scale: 1.3,
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      }
    });

    // 3. The Void Drop (Theme Variable Interpolation to Dark Mode)
    gsap.fromTo("html", {
      "--color-background-primary": "#F3F4F6",
      "--color-text-primary": "#111827",
      "--color-text-muted": "#6B7280",
      "--color-surface": "#E5E7EB",
    }, {
      "--color-background-primary": "#111827",
      "--color-text-primary": "#ffffff",
      "--color-text-muted": "#9ca3af",
      "--color-surface": "#374151",
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "center center",
        end: "bottom top",
        scrub: true,
      }
    });

    // 4. Parallax 'The Crave List' away from the massive burger
    gsap.to(".crave-list-title", {
      y: 150,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      }
    });

  }, { scope: container });

  return (
    <div ref={container} className="page-container w-full bg-background-primary min-h-screen pt-24 overflow-hidden relative">
      
      <main className="hero-section w-full relative h-[100vh] min-h-[700px] flex flex-col justify-between">
        
        {/* STAIRCASE TYPOGRAPHY (Massive Scale to Fill Space) */}
        <div className="absolute inset-0 flex flex-col justify-center px-4 md:px-[8%] pointer-events-none z-20 w-full pb-[15vh]">
           
           {/* 'Crave' - Left */}
           <div className="overflow-hidden self-start mt-8 md:mt-0 md:-mt-12 pb-4 md:pb-8">
             <h1 className="hero-word hero-word-left text-[clamp(5.5rem,24vw,26rem)] font-display font-medium leading-[0.75] tracking-tighter text-text-primary transition-colors">
               Crave
             </h1>
           </div>

           {/* 'wala' - Center */}
           <div className="overflow-hidden self-center my-12 md:my-0 pb-4 md:pb-8">
             <h1 className="hero-word hero-word-right text-[clamp(5.5rem,24vw,26rem)] font-display font-medium leading-[0.75] tracking-tighter text-transparent [-webkit-text-stroke:2px_#111827] md:[-webkit-text-stroke:5px_#111827] transition-colors">
               wala
             </h1>
           </div>

           {/* 'bite' - Right */}
           <div className="overflow-hidden self-end mb-16 md:-mb-12 relative mr-4 md:mr-0 pb-4 md:pb-8">
             <h1 className="hero-word hero-word-left text-[clamp(5.5rem,24vw,26rem)] font-display font-medium leading-[0.75] tracking-tighter text-accent-primary">
               bite
             </h1>
           </div>

        </div>

        {/* CENTERPIECE IMAGE (Hyper-Real Combo - z-10) */}
        <div className="absolute top-[45%] md:top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[160vw] h-[75vh] md:w-[82vw] md:h-[82vh] flex items-center justify-center pointer-events-none">
          <div className="hero-image-scroll w-full h-full">
            <div className="hero-image-wrapper w-full h-full flex items-center justify-center">
              <img 
                src="/hero-combo.png" 
                alt="Crave Wala Combo"
                className="w-full h-full object-contain mix-blend-multiply drop-shadow-[0_60px_100px_rgba(255,94,0,0.3)] opacity-95 transition-transform duration-1000"
              />
            </div>
          </div>
        </div>

        {/* UI ELEMENTS EXACTLY MATCHING BANZAI IMAGE */}

        {/* Orange CTA: Sticky FAB on Mobile, Absolute South-West on Desktop */}
        <div className="hero-cta fixed bottom-6 right-6 md:absolute md:top-[44%] md:left-[12%] md:bottom-auto md:right-auto z-40">
          <Link href="/menu" className="w-24 h-24 md:w-56 md:h-56 rounded-full bg-gradient-to-br from-[#FF8A00] to-[#FF5E00] text-white flex items-center justify-center font-bold text-base md:text-2xl hover:scale-105 transition-transform duration-300 shadow-2xl shadow-accent-primary/40 pointer-events-auto cursor-pointer text-center leading-tight">
            Quick<br/>Order
          </Link>
        </div>

      </main>

      {/* Featured Menu Preview (Tucked behind hero elements) */}
      <section className="menu-section rounded-t-[3rem] md:rounded-t-[4rem] pt-[45vh] md:pt-[50vh] pb-32 px-4 md:px-8 z-0 relative -mt-[35vh] md:-mt-[40vh] shadow-[0_-20px_50px_rgba(0,0,0,0.03)] border-t border-surface/50">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="crave-list-title text-4xl md:text-6xl font-display font-black uppercase mb-16 text-center tracking-tighter relative z-10">The Crave List</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map(item => (
              <div key={item.id} className="menu-card group flex flex-col items-center text-center p-8 rounded-3xl bg-surface/5 hover:shadow-xl transition-all duration-300 border border-transparent hover:border-surface/20 backdrop-blur-sm">
                <div className="w-48 h-48 rounded-full overflow-hidden mb-8 shadow-lg group-hover:scale-105 transition-transform duration-500">
                  <img 
                    src={`https://source.unsplash.com/featured/800x800/?food,${item.categoryId}`} 
                    alt={item.name} 
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                  />
                </div>
                <h3 className="text-2xl font-display font-bold uppercase mb-2">{item.name}</h3>
                <p className="text-text-muted mb-4">{item.description}</p>
                <span className="text-2xl font-black text-[#FF5E00] mb-6">₹{item.price}</span>
                <Link href="/menu" className="w-full py-3 rounded-full bg-[#FF5E00] text-white font-bold hover:bg-[#FF8A00] transition-colors">
                  Crave This
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
