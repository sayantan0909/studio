
"use client";

import { ScreeningTool } from "@/components/features/screening-tool";
import { ClipboardList } from "lucide-react";
import { motion } from "framer-motion";

export default function ScreeningTestPage() {
  return (
    <div className="container py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <ClipboardList className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-4xl font-bold tracking-tighter mt-4">Mental Health Screening</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          These tools are for screening purposes and are not a substitute for a professional diagnosis.
        </p>
      </motion.div>
      <ScreeningTool />
    </div>
  );
}
