import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-1");

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter">
            Kerkt: Build Your Digital Presence
          </h1>
          <p className="text-lg text-muted-foreground">
            Welcome to Kerkt, the ultimate template for developers, designers, and
            creatives to build a stunning, professional online portfolio. Clean,
            modern, and easy to customize.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg">
              <Link href="/projects">
                Explore Projects <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
        <div className="relative h-80 w-full rounded-2xl shadow-2xl overflow-hidden group">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <h3 className="text-white font-bold text-2xl font-headline">
              Modern & Professional
            </h3>
            <p className="text-white/90 mt-1">
              Designs that make your work stand out.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
