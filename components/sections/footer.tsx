import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cafe } from "@/lib/cafe-data";

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com/velourahouse", short: "IG" },
  { label: "Facebook", href: "https://facebook.com/velourahouse", short: "FB" },
  { label: "X / Twitter", href: "https://twitter.com/velourahouse", short: "X" }
];

export function Footer() {
  return (
    <footer className="bg-cafe-linen py-14 dark:bg-cafe-espresso">
      <div className="container grid gap-10 lg:grid-cols-[1fr_1fr_0.8fr]">
        <div>
          <h2 className="font-serif text-4xl font-semibold">{cafe.name}</h2>
          <p className="mt-4 max-w-md leading-7 text-muted-foreground">
            Artisan cafe, reserve brew bar, brunch kitchen, and candlelit evening salon in South Jakarta.
          </p>
          <div className="mt-6 flex gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                aria-label={link.label}
                href={link.href}
                className="grid h-11 w-11 place-items-center rounded-full border text-sm font-bold transition hover:bg-secondary"
              >
                {link.short}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Join the coffee letter</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Monthly tasting notes, jazz schedules, and early access to chef-led pairing nights.
          </p>
          <form className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Input type="email" placeholder="you@example.com" aria-label="Email address" required />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>

        <div>
          <h3 className="font-semibold">Contact</h3>
          <div className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
            <p>{cafe.address}</p>
            <p>{cafe.phone}</p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              {cafe.email}
            </p>
            <p>{cafe.instagram}</p>
          </div>
        </div>
      </div>

      <div className="container mt-10 border-t pt-6 text-sm text-muted-foreground">
        <p>© 2026 Veloura House. Crafted for warm hospitality, specialty coffee, and memorable tables.</p>
      </div>
    </footer>
  );
}
