"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { testimonials } from "@/lib/cafe-data";
export function Testimonials() { return <section className="bg-cafe-linen py-24 dark:bg-background md:py-32"><div className="container"><SectionHeading eyebrow="Guest Notes" title="Loved by regulars, creatives, and culinary travelers."/><motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-14 grid gap-6 lg:grid-cols-3">{testimonials.map((t) => <motion.div variants={fadeUp} key={t.name}><Card className="h-full border-cafe-latte/50 bg-background/80 p-7"><div className="flex gap-1 text-cafe-copper">{Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="h-5 w-5 fill-current"/>)}</div><blockquote className="mt-6 text-lg leading-8 text-muted-foreground">“{t.quote}”</blockquote><div className="mt-8 flex items-center gap-4"><Image src={t.avatar} alt={`${t.name} avatar`} width={56} height={56} className="rounded-full"/><div><p className="font-semibold">{t.name}</p><p className="text-sm text-muted-foreground">{t.role}</p></div></div></Card></motion.div>)}</motion.div></div></section>; }
