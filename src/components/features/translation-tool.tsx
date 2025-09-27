
"use client";

import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { languages } from "@/lib/languages";
import { ArrowRightLeft, Loader2, AlertTriangle } from "lucide-react";
import { translateText } from "@/ai/flows/translate-text";
import { useToast } from "@/hooks/use-toast";
import { autoDetectLanguage } from "@/ai/flows/auto-detect-language";
import { motion } from "framer-motion";

export function TranslationTool() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("es");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { toast } = useToast();

  useEffect(() => {
    const detectLanguage = async () => {
      try {
        // This is a simplified client-side detection.
        const browserLang = navigator.language.split("-")[0];
        if (languages.find(l => l.code === browserLang)) {
            setSourceLang(browserLang);
        }
      } catch (e) {
        console.error("Could not auto-detect language.");
      }
    };
    detectLanguage();
  }, []);

  const handleTranslate = async () => {
    if (!inputText) return;
    setIsLoading(true);
    setError(null);
    try {
      const result = await translateText({
        text: inputText,
        sourceLanguage: languages.find(l => l.code === sourceLang)?.name || 'English',
        targetLanguage: languages.find(l => l.code === targetLang)?.name || 'Spanish',
      });
      setOutputText(result.translatedText);
    } catch (err) {
      console.error("Translation error:", err);
      setError("Failed to translate text. Please try again.");
      toast({
        title: "Translation Failed",
        description: "There was an error processing your request. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(outputText);
    setOutputText(inputText);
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
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center">Translate Text</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
            {/* Source Language */}
            <div className="flex flex-col gap-2">
              <Select value={sourceLang} onValueChange={setSourceLang}>
                <SelectTrigger>
                  <SelectValue placeholder="Select source language" />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Textarea
                placeholder="Enter text to translate..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="h-40"
              />
            </div>

            {/* Swap Button */}
            <Button variant="ghost" size="icon" onClick={handleSwapLanguages} aria-label="Swap languages">
              <ArrowRightLeft className="h-6 w-6 text-muted-foreground" />
            </Button>

            {/* Target Language */}
            <div className="flex flex-col gap-2">
              <Select value={targetLang} onValueChange={setTargetLang}>
                <SelectTrigger>
                  <SelectValue placeholder="Select target language" />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Textarea
                placeholder="Translation will appear here..."
                value={outputText}
                readOnly
                className="h-40 bg-muted"
              />
            </div>
          </div>

          <div className="flex justify-center">
            <Button size="lg" onClick={handleTranslate} disabled={isLoading || !inputText}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Translating...
                </>
              ) : (
                "Translate"
              )}
            </Button>
          </div>

          {error && (
            <div className="flex items-center justify-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              <p>{error}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
