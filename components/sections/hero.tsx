"use client";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { cafe } from "@/lib/cafe-data";

const nav = ["About", "Menu", "Gallery", "Experience", "Hours"];
export function Hero() {
  return <section className="relative min-h-screen overflow-hidden bg-cafe-espresso text-white"><Image priority src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2200&q=85" alt="Veloura House artisan cafe interior at golden hour" fill sizes="100vw" className="object-cover"/><div className="absolute inset-0 bg-gradient-to-b from-cafe-espresso/85 via-cafe-espresso/45 to-cafe-espresso/90"/><div className="absolute inset-0 bg-grain bg-[size:18px_18px] opacity-30"/>
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-cafe-espresso/55 backdrop-blur-xl"><div className="container flex h-16 items-center justify-between"><a href="#" className="font-serif text-2xl font-semibold tracking-wide">{cafe.name}</a><nav className="hidden items-center gap-8 md:flex">{nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-white/78 transition hover:text-white">{item}</a>)}</nav><div className="flex items-center gap-3"><ThemeToggle/><Button asChild size="sm" variant="accent"><a href="#reservation">Reserve</a></Button></div></div></header>
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="container relative z-10 flex min-h-screen items-center pt-20"><div className="max-w-4xl py-20"><motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur"><MapPin className="h-4 w-4 text-cafe-latte"/> Senopati, South Jakarta</motion.div><motion.h1 variants={fadeUp} className="font-serif text-6xl font-semibold leading-[0.92] tracking-tight text-balance sm:text-7xl lg:text-8xl">{cafe.name}</motion.h1><motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-white/82 md:text-2xl">{cafe.tagline}</motion.p><motion.div variants={fadeUp} className="mt-10 flex flex-col gap-4 sm:flex-row"><Button asChild size="lg" variant="accent"><a href="#reservation">Reserve a Table <ArrowRight className="h-5 w-5"/></a></Button><Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white hover:text-cafe-espresso"><a href="#menu">Explore Menu</a></Button></motion.div></div></motion.div>
    <div className="absolute bottom-8 right-6 z-10 hidden rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur md:block"><p className="text-xs uppercase tracking-[0.3em] text-cafe-latte">Tonight</p><p className="mt-2 font-serif text-2xl">Acoustic Jazz 19:30</p></div>
  </section>;
}
