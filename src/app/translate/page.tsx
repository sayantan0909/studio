import { TranslationTool } from "@/components/features/translation-tool";
import { Languages } from "lucide-react";

export default function TranslatePage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12">
        <Languages className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-4xl font-bold tracking-tighter mt-4">AI Translator</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Break language barriers with our powerful translation tool.
        </p>
      </div>
      <TranslationTool />
    </div>
  );
}
