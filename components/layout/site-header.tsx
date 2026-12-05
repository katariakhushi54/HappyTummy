"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Search, ShoppingBag } from "lucide-react";
import { Container } from "./container";
import { Button } from "../ui/button";

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${isScrolled ? "bg-background-primary/90 backdrop-blur-md shadow-sm border-b border-surface/50" : "bg-transparent"}`}>
      <Container className="flex h-24 items-center justify-between">
        {/* Left: Brand/Logo */}
        <Link href="/" className="flex items-center">
          <img 
            src="/logo.png" 
            alt="Crave Wala Bite" 
            className="h-10 md:h-14 w-auto object-contain mix-blend-multiply hover:opacity-80 transition-opacity"
          />
        </Link>

        {/* Center: Minimal Text Nav */}
        <nav className="hidden md:flex items-center gap-12 text-[11px] font-bold uppercase tracking-widest text-text-primary">
          <Link href="/" className="hover:text-accent-primary transition-colors">Home</Link>
          <Link href="/about" className="hover:text-accent-primary transition-colors">About</Link>
          <Link href="/menu" className="hover:text-accent-primary transition-colors">Menu</Link>
          <Link href="/location" className="hover:text-accent-primary transition-colors">Locations</Link>
        </nav>

        {/* Right: Icons */}
        <div className="hidden md:flex items-center space-x-4">
          <button className="w-10 h-10 rounded-full bg-background-secondary flex items-center justify-center hover:bg-surface transition-colors shadow-sm">
            <Search className="w-4 h-4 text-text-primary" />
          </button>
          <button className="w-10 h-10 rounded-full bg-background-secondary flex items-center justify-center hover:bg-surface transition-colors shadow-sm">
            <ShoppingBag className="w-4 h-4 text-text-primary" />
          </button>
          <div className="w-10 h-10 rounded-full bg-accent-primary text-white flex items-center justify-center font-bold text-xs shadow-sm overflow-hidden">
            U
          </div>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
        >
          <span className="sr-only">Toggle Menu</span>
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {/* Mobile Nav Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-b border-surface bg-background-primary pb-4 pt-2 shadow-xl absolute w-full left-0">
          <Container className="flex flex-col space-y-4">
            <Link href="/" className="text-sm font-bold uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link href="/menu" className="text-sm font-bold uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>Menu</Link>
            <Link href="/about" className="text-sm font-bold uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>About</Link>
            <Link href="/location" className="text-sm font-bold uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>Location</Link>
          </Container>
        </div>
      )}
    </header>
  );
}
