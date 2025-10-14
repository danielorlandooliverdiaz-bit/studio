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
          <h1 className="font-headline text-4xl md:text-6xl tracking-tighter glitch">
             <span aria-hidden="true">Kerkt</span>
            Kerkt
            <span aria-hidden="true">Kerkt</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            &gt; A portfolio template for developers, designers, and hackers.
            Clean, modern, and ready for customization. Welcome to the machine.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg">
              <Link href="/projects">
                ./view_projects <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/contact">contact()</Link>
            </Button>
          </div>
        </div>
        <div className="relative h-80 w-full border-2 border-primary/20 shadow-2xl shadow-primary/10 overflow-hidden group">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-50 group-hover:opacity-75"
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <h3 className="text-primary font-bold text-2xl font-headline text-glow">
              Modern & Professional
            </h3>
            <p className="text-muted-foreground mt-1">
              Designs that make your work stand out.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
