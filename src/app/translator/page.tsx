
"use client";

import { TranslationTool } from "@/components/features/translation-tool";
import { Languages } from "lucide-react";
import { motion } from "framer-motion";

export default function TranslatorPage() {
  return (
    <div className="container py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <Languages className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-4xl font-bold tracking-tighter mt-4">AI Translator</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Break language barriers with our powerful translation tool.
        </p>
      </motion.div>
      <TranslationTool />
    </div>
  );
}
