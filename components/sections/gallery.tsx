"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { scaleIn, staggerContainer } from "@/lib/animations";
import { galleryImages } from "@/lib/cafe-data";
export function Gallery() { return <section id="gallery" className="bg-background py-24 md:py-32"><div className="container"><SectionHeading eyebrow="Gallery" title="Rich textures, golden light, and table moments worth lingering over."/><motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3">{galleryImages.map((img, i) => <motion.figure variants={scaleIn} key={img.src} className="mb-5 overflow-hidden rounded-[2rem] bg-card shadow-sm"><div className={`relative ${img.span === "tall" ? "h-[520px]" : img.span === "wide" ? "h-[340px]" : "h-[420px]"}`}><Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 hover:scale-105" loading={i < 2 ? "eager" : "lazy"}/></div><figcaption className="p-5 text-sm text-muted-foreground">{img.alt}</figcaption></motion.figure>)}</motion.div></div></section>; }
