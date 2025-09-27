
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { FileText, Youtube, Music, Gamepad2 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const resourceCategories = [
  {
    title: "PDFs",
    icon: <FileText className="h-12 w-12 text-primary" />,
    description: "Helpful guides and reading materials.",
  },
  {
    title: "Mental Health Videos",
    icon: <Youtube className="h-12 w-12 text-primary" />,
    description: "Guided meditations, talks, and tips.",
  },
  {
    title: "Motivational Songs & Music",
    icon: <Music className="h-12 w-12 text-primary" />,
    description: "Playlists to uplift and inspire you.",
  },
  {
    title: "Health Care Games",
    icon: <Gamepad2 className="h-12 w-12 text-primary" />,
    description: "Engaging games to relax your mind.",
  },
];

export default function ResourcesPage() {
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const handleCardClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsAlertOpen(true);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="container py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold tracking-tighter">Resource Hub</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Explore a curated collection of resources to support your mental
          wellness journey.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {resourceCategories.map((category, i) => (
          <motion.div
            key={category.title}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
          >
            <Link href="#" onClick={handleCardClick} legacyBehavior>
              <a className="block hover:no-underline">
                <Card className="text-center h-full hover:border-primary/50 hover:shadow-lg transition-all duration-300 transform">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
                      {category.icon}
                    </div>
                    <CardTitle>{category.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{category.description}</p>
                  </CardContent>
                </Card>
              </a>
            </Link>
          </motion.div>
        ))}
      </div>

      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-center text-2xl">
              ⚙️ Working in Progress!
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center pt-2">
              This feature is currently under development. Please check back later.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button onClick={() => setIsAlertOpen(false)} className="w-full">
              Close
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
