
"use client";

import { VideoUploader } from "@/components/features/video-uploader";
import { Video } from "lucide-react";
import { motion } from "framer-motion";

export default function VideoRecognitionPage() {
  return (
    <div className="container py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <Video className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-4xl font-bold tracking-tighter mt-4">AI Video Recognition</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Upload a short video to get an AI-powered summary. A new way to reflect on your visual diaries.
        </p>
      </motion.div>
      <VideoUploader />
    </div>
  );
}
