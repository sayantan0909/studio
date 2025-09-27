
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, BotMessageSquare, Users, Languages, AudioLines, Video } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PlaceHolderImages } from "@/lib/placeholder-images";


const features = [
  {
    title: "AI-Powered Analysis",
    description: "Upload audio or video journals to get insights into your mood patterns.",
    icon: <BotMessageSquare className="h-8 w-8 text-accent" />,
    href: "/#",
  },
  {
    title: "Peer Support Forum",
    description: "Connect with others in a safe, anonymous community.",
    icon: <Users className="h-8 w-8 text-accent" />,
    href: "/community",
  },
  {
    title: "Multilingual Support",
    description: "Access mental health resources in your native language.",
    icon: <Languages className="h-8 w-8 text-accent" />,
    href: "/translate",
  },
];

const subFeatures = [
    {
        title: "AI Audio Recognition",
        href: "/audio",
        icon: <AudioLines className="h-6 w-6 text-primary" />,
    },
    {
        title: "AI Video Analysis",
        href: "/video",
        icon: <Video className="h-6 w-6 text-primary" />,
    }
]

export default function Home() {
    const heroImage = PlaceHolderImages.find(p => p.id === "hero-background");

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        {/* Hero Section */}
        <motion.section 
            className="relative w-full h-[80vh] flex items-center justify-center text-center text-white overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
          {heroImage && (
             <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/60" />
          <motion.div 
            className="relative z-10 container px-4 md:px-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
              Welcome to OpenMindHub
            </h1>
            <p className="max-w-[700px] mx-auto text-lg md:text-xl text-neutral-200 mb-8">
              Your personal AI-powered companion for mental wellness. Understand your thoughts and feelings like never before.
            </p>
            <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <Link href="/screening">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-xl shadow-lg">
                        Take a Screening Test
                    </Button>
                </Link>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* Features Section */}
        <section className="py-12 md:py-24 bg-background">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Features to Support Your Journey</h2>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed mt-4">
                Explore tools designed to provide insight, connection, and support whenever you need it.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <motion.div
                    key={feature.title}
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                >
                    <Card className="h-full hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                    <CardHeader className="flex flex-row items-center gap-4">
                        {feature.icon}
                        <CardTitle>{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{feature.description}</p>
                        {feature.title === "AI-Powered Analysis" && (
                             <div className="mt-4 flex flex-col gap-2">
                                {subFeatures.map((sub) => (
                                    <Link key={sub.href} href={sub.href} passHref>
                                        <Button variant="outline" className="w-full justify-start">
                                            {sub.icon}
                                            <span className="ml-2">{sub.title}</span>
                                        </Button>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </CardContent>
                    </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-12 md:py-24 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">How It Works</h2>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed mt-4">
                A simple, confidential, and secure process to put you in control of your mental wellness.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <motion.div variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.1 }}>
                  <Card className="p-6 border-0 bg-transparent shadow-none">
                    <CheckCircle2 className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-bold">1. Take a Screening</h3>
                    <p className="text-muted-foreground mt-2">Start with a confidential screening test to understand your current state.</p>
                  </Card>
              </motion.div>
              <motion.div variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2 }}>
                  <Card className="p-6 border-0 bg-transparent shadow-none">
                    <BotMessageSquare className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-bold">2. Get AI Insights</h3>
                    <p className="text-muted-foreground mt-2">Use our AI tools to analyze your thoughts and emotions through voice or video.</p>
                  </Card>
              </motion.div>
               <motion.div variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.3 }}>
                  <Card className="p-6 border-0 bg-transparent shadow-none">
                    <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-bold">3. Connect & Grow</h3>
                    <p className="text-muted-foreground mt-2">Access resources, connect with the community, and book professional help if needed.</p>
                  </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
