
"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Mic, StopCircle, Loader2, AlertTriangle } from "lucide-react";
import { transcribeAudio } from "@/ai/flows/transcribe-audio-input";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "../ui/progress";
import { motion } from "framer-motion";

const MAX_RECORDING_TIME_MS = 20000; // 20 seconds

export function AudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const { toast } = useToast();

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => {
          if (prev >= MAX_RECORDING_TIME_MS) {
            stopRecording();
            return MAX_RECORDING_TIME_MS;
          }
          return prev + 100;
        });
      }, 100);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setRecordingTime(0);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const startRecording = async () => {
    setError(null);
    setTranscription("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        chunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: "audio/webm" });
        handleTranscription(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      setError("Could not access microphone. Please check your browser permissions.");
      toast({
        title: "Microphone Error",
        description: "Could not access microphone. Please check your browser permissions.",
        variant: "destructive"
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleTranscription = async (audioBlob: Blob) => {
    setIsLoading(true);
    const reader = new FileReader();
    reader.readAsDataURL(audioBlob);
    reader.onloadend = async () => {
      const base64Audio = reader.result as string;
      try {
        const result = await transcribeAudio({ audioDataUri: base64Audio });
        setTranscription(result.transcription);
      } catch (err) {
        console.error("Transcription error:", err);
        setError("Failed to transcribe audio. Please try again.");
        toast({
          title: "Transcription Failed",
          description: "There was an error processing your audio. Please try again.",
          variant: "destructive"
        });
      } finally {
        setIsLoading(false);
      }
    };
  };

  const progress = (recordingTime / MAX_RECORDING_TIME_MS) * 100;
  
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
          <CardTitle>Record Your Voice</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <Button
            size="lg"
            onClick={isRecording ? stopRecording : startRecording}
            disabled={isLoading}
            className="w-48"
          >
            {isRecording ? (
              <>
                <StopCircle className="mr-2 h-5 w-5" />
                Stop Recording
              </>
            ) : (
              <>
                <Mic className="mr-2 h-5 w-5" />
                Start Recording
              </>
            )}
          </Button>

          {isRecording && (
            <div className="w-full">
              <Progress value={progress} className="w-full" />
              <p className="text-sm text-muted-foreground mt-2 text-center">
                {Math.ceil(recordingTime / 1000)}s / {MAX_RECORDING_TIME_MS / 1000}s
              </p>
            </div>
          )}
          
          {isLoading && (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin" />
              <p>Processing your audio...</p>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              <p>{error}</p>
            </div>
          )}

          {transcription && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full p-4 bg-muted rounded-md border"
            >
              <h3 className="font-semibold mb-2">Transcription:</h3>
              <p className="text-muted-foreground">{transcription}</p>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
