
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle2, BotMessageSquare, Users, Languages, AudioLines, Video } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero-background");
  const testimonials = PlaceHolderImages.filter(p => p.id.startsWith("avatar-"));

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white overflow-hidden">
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
          <div className="relative z-10 container px-4 md:px-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 animate-fade-in-down">
              Welcome to OpenMindHub
            </h1>
            <p className="max-w-[700px] mx-auto text-lg md:text-xl text-neutral-200 mb-8 animate-fade-in-up">
              Your personal AI-powered companion for mental wellness. Understand your thoughts and feelings like never before.
            </p>
            <Link href="/login">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Get Started
              </Button>
            </Link>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-12 md:py-24 bg-card">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center mb-12">How It Works</h2>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <div className="rounded-full bg-primary/10 p-4 mb-4">
                  <AudioLines className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">1. Record Your Thoughts</h3>
                <p className="text-muted-foreground">
                  Use our audio or video tools to express yourself freely and privately.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="rounded-full bg-primary/10 p-4 mb-4">
                  <BotMessageSquare className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">2. Get AI Insights</h3>
                <p className="text-muted-foreground">
                  Our advanced AI analyzes your input to provide summaries and identify key themes.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="rounded-full bg-primary/10 p-4 mb-4">
                  <Users className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">3. Connect with Community</h3>
                <p className="text-muted-foreground">
                  Optionally, share experiences and find support in our peer-to-peer forum.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-12 md:py-24">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center mb-12">Our Features</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <motion.div
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="h-full">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <AudioLines className="h-8 w-8 text-accent" />
                    <CardTitle>AI Audio Recognition</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Transcribe your voice notes into text and gain clarity on your spoken thoughts.</p>
                  </CardContent>
                </Card>
              </motion.div>
              <motion.div
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="h-full">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <Video className="h-8 w-8 text-accent" />
                    <CardTitle>AI Video Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Get summaries of your video diaries, helping you reflect on your visual expressions.</p>
                  </CardContent>
                </Card>
              </motion.div>
              <motion.div
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="h-full">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <Users className="h-8 w-8 text-accent" />
                    <CardTitle>Peer Support Forum</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Connect with others on a similar journey in a safe and supportive community space.</p>
                  </CardContent>
                </Card>
              </motion.div>
              <motion.div
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="h-full">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <Languages className="h-8 w-8 text-accent" />
                    <CardTitle>Multilingual Support</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Use our app in your native language and translate content with our powerful AI tool.</p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-12 md:py-24 bg-card">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center mb-12">What Our Users Say</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {testimonials.map((testimonial, i) => (
                <Card key={testimonial.id} className="flex flex-col">
                  <CardContent className="pt-6 flex-1">
                    <p className="text-muted-foreground mb-4">
                      {i === 0 && "OpenMindHub has been a game-changer for my mental health. The AI insights are surprisingly accurate."}
                      {i === 1 && "Being able to just talk and get a transcript is amazing. It helps me process things so much better."}
                      {i === 2 && "The community is so supportive. It's great to know I'm not alone."}
                    </p>
                  </CardContent>
                  <CardHeader className="flex-row items-center gap-4 pt-0">
                    <Avatar>
                      <AvatarImage src={testimonial.imageUrl} alt={testimonial.description} data-ai-hint={testimonial.imageHint} />
                      <AvatarFallback>{['J', 'A', 'M'][i]}D</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{['Jane Doe', 'Alex Smith', 'Maria Garcia'][i]}</p>
                      <p className="text-sm text-muted-foreground">OpenMindHub User</p>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-12 md:py-24">
          <div className="container max-w-3xl px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center mb-12">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Is my data private?</AccordionTrigger>
                <AccordionContent>
                  Yes, your privacy is our top priority. All your personal recordings and analyses are confidential and securely stored. You control what, if anything, you share with the community.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>How does the AI work?</AccordionTrigger>
                <AccordionContent>
                  We use state-of-the-art AI models to transcribe audio and analyze video content. The AI is trained to identify patterns and themes to provide you with helpful insights, not to diagnose or to replace professional help.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Is OpenMindHub a replacement for therapy?</AccordionTrigger>
                <AccordionContent>
                  No. OpenMindHub is a tool for self-reflection and peer support. It is not a substitute for professional medical advice, diagnosis, or treatment.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>
    </div>
  );
}
