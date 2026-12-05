import * as React from "react";
import Link from "next/link";
import { Container } from "./container";
import { businessData } from "@/data/business";

export function Footer() {
  return (
    <footer className="bg-[#111827] text-white pt-16 md:pt-24 pb-8 overflow-hidden relative">
      <Container className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 relative z-10">
        
        {/* Brand Column */}
        <div className="space-y-6">
          <Link href="/" className="text-2xl font-display font-black uppercase tracking-tight text-[#FF5E00]">
            Crave Wala Bite
          </Link>
          <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
            Experience bold, unapologetic flavors crafted fresh for the craving that wouldn't leave you alone.
          </p>
        </div>
        
        {/* Location Column */}
        <div className="space-y-6">
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Visit Us</h4>
          <address className="not-italic text-sm text-gray-300 space-y-2">
            <p className="leading-relaxed">
              {businessData.address}<br />
              {businessData.locality}, {businessData.city}
            </p>
            <div className="pt-4">
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Hours</p>
              <p>Open Daily</p>
              <p className="text-[#FF5E00] font-bold">11:00 AM &ndash; 3:00 AM</p>
            </div>
          </address>
        </div>

        {/* Links Column */}
        <div className="space-y-6">
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Explore</h4>
          <nav className="flex flex-col space-y-3 text-sm text-gray-300 font-medium">
            <Link href="/menu" className="hover:text-[#FF5E00] transition-colors w-fit">Full Menu</Link>
            <Link href="/about" className="hover:text-[#FF5E00] transition-colors w-fit">Our Story</Link>
            <Link href="/location" className="hover:text-[#FF5E00] transition-colors w-fit">Get Directions</Link>
          </nav>
        </div>

        {/* Connect Column */}
        <div className="space-y-6">
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Connect</h4>
          <nav className="flex flex-col space-y-3 text-sm text-gray-300 font-medium">
            {businessData.socialProfiles.map((p, i) => (
              <a key={i} href={p.url} target="_blank" rel="noreferrer" className="hover:text-[#FF5E00] transition-colors capitalize w-fit flex items-center gap-2">
                {p.platform} ↗
              </a>
            ))}
            {businessData.phone && businessData.phone !== "[CONTENT_REQUIRED]" && (
              <a href={`tel:${businessData.phone}`} className="hover:text-[#FF5E00] transition-colors pt-4 block font-bold">
                {businessData.phone}
              </a>
            )}
          </nav>
        </div>
      </Container>
      
      {/* Massive Brand Anchor & Copyright */}
      <div className="mt-20 border-t border-gray-800 relative pt-8 flex flex-col items-center">
        <div className="text-gray-500 text-xs mb-8">
          &copy; {new Date().getFullYear()} {businessData.name}. All rights reserved.
        </div>
        <h1 className="text-[20vw] leading-[0.75] font-display font-black text-gray-800/40 tracking-tighter text-center select-none pointer-events-none whitespace-nowrap">
          CRAVE WALA BITE
        </h1>
      </div>
    </footer>
  );
}
