
"use client";

import { useState, useRef } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Upload, Loader2, AlertTriangle } from "lucide-react";
import { analyzeVideo } from "@/ai/flows/analyze-video-input";
import { useToast } from "@/hooks/use-toast";
import { Input } from "../ui/input";
import { motion } from "framer-motion";

const MAX_FILE_SIZE_MB = 10;

export function VideoUploader() {
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setError(`File size cannot exceed ${MAX_FILE_SIZE_MB}MB.`);
      toast({
        title: "File Too Large",
        description: `Please select a file smaller than ${MAX_FILE_SIZE_MB}MB.`,
        variant: "destructive"
      });
      setSelectedFile(null);
      return;
    }
    setError(null);
    setSelectedFile(file);
    setSummary("");
  };

  const handleAnalysis = async () => {
    if (!selectedFile) {
      setError("Please select a video file first.");
      return;
    }

    setIsLoading(true);
    setError(null);

    const reader = new FileReader();
    reader.readAsDataURL(selectedFile);
    reader.onloadend = async () => {
      const base64Video = reader.result as string;
      try {
        const result = await analyzeVideo({ videoDataUri: base64Video });
        setSummary(result.summary);
      } catch (err) {
        console.error("Video analysis error:", err);
        setError("Failed to analyze video. Please try again.");
        toast({
          title: "Analysis Failed",
          description: "There was an error processing your video. Please try again.",
          variant: "destructive"
        });
      } finally {
        setIsLoading(false);
      }
    };
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -5, scale: 1.02 }}
    >
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle>Upload a Video</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <Input
            type="file"
            accept="video/*"
            onChange={handleFileChange}
            ref={fileInputRef}
            className="w-full"
            aria-label="Upload video"
          />

          {selectedFile && (
            <p className="text-sm text-muted-foreground">
              Selected: {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
            </p>
          )}

          <Button
            size="lg"
            onClick={handleAnalysis}
            disabled={isLoading || !selectedFile}
            className="w-48"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-5 w-5" />
                Analyze Video
              </>
            )}
          </Button>

          {error && (
            <div className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              <p>{error}</p>
            </div>
          )}

          {summary && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full p-4 bg-muted rounded-md border"
            >
              <h3 className="font-semibold mb-2">Video Summary:</h3>
              <p className="text-muted-foreground">{summary}</p>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
