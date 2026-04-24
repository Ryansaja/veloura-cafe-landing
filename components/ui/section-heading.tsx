import { cn } from "@/lib/utils";
export function SectionHeading({ eyebrow, title, description, className }: { eyebrow: string; title: string; description?: string; className?: string }) {
  return <div className={cn("mx-auto max-w-3xl text-center", className)}><p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-cafe-copper">{eyebrow}</p><h2 className="font-serif text-4xl font-semibold leading-tight text-balance md:text-6xl">{title}</h2>{description ? <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">{description}</p> : null}</div>;
}
