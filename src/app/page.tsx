
"use client";

import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero-background");

  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full h-[calc(100vh-3.5rem)] flex items-center justify-center text-center text-white overflow-hidden">
          {heroImage && (
             <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 container px-4 md:px-6"
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
              Welcome to OpenMindHub
            </h1>
            <p className="max-w-[700px] mx-auto text-lg md:text-xl text-neutral-200 mb-8">
              Your personal AI-powered companion for mental wellness. Understand your thoughts and feelings like never before.
            </p>
            <Link href="/dashboard">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-xl shadow-lg transition-transform transform hover:scale-105">
                Get Started
              </Button>
            </Link>
          </motion.div>
        </section>
      </main>
    </div>
  );
}

