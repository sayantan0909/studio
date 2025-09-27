
"use client";

import { AudioRecorder } from "@/components/features/audio-recorder";
import { AudioLines } from "lucide-react";
import { motion } from "framer-motion";

export default function AudioRecognitionPage() {
  return (
    <div className="container py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <AudioLines className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-4xl font-bold tracking-tighter mt-4">AI Audio Recognition</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Record your thoughts, transcribe your voice, and gain new insights. Your recordings are private and secure.
        </p>
      </motion.div>
      <AudioRecorder />
    </div>
  );
}
