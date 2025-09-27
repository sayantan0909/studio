
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  AudioLines,
  Video,
  Languages,
  Users,
  ClipboardList,
  BookOpen,
} from "lucide-react";

const features = [
  {
    icon: <AudioLines className="h-10 w-10" />,
    title: "Audio Recognition",
    href: "/audio-recognition",
  },
  {
    icon: <Video className="h-10 w-10" />,
    title: "Video Recognition",
    href: "/video-recognition",
  },
  {
    icon: <Languages className="h-10 w-10" />,
    title: "Translator",
    href: "/translator",
  },
  {
    icon: <Users className="h-10 w-10" />,
    title: "Community",
    href: "/community",
  },
  {
    icon: <ClipboardList className="h-10 w-10" />,
    title: "Screening Test",
    href: "/screening-test",
  },
  {
    icon: <BookOpen className="h-10 w-10" />,
    title: "Resource Hub",
    href: "/resources",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function DashboardPage() {
  return (
    <div className="container py-12 md:py-16">
       <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold tracking-tighter">Dashboard</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Explore the tools and features OpenMindHub has to offer.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {features.map((feature, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Link href={feature.href}>
              <motion.div
                className="group relative flex flex-col items-center justify-center p-8 bg-card rounded-2xl h-48 shadow-sm cursor-pointer overflow-hidden from-pink-50 via-white to-teal-50"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0px 10px 30px -5px rgba(0, 0, 0, 0.1)",
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
                style={{
                   background: 'linear-gradient(135deg, hsl(var(--card)), hsl(var(--background)))'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-teal-100/30 via-transparent to-pink-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 dark:from-teal-900/30 dark:to-pink-900/30" />
                <div className="relative z-10 flex flex-col items-center justify-center text-center gap-4">
                  <div className="text-accent">{feature.icon}</div>
                  <h2 className="text-xl font-semibold text-card-foreground">
                    {feature.title}
                  </h2>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
