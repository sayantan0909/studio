import { VideoUploader } from "@/components/features/video-uploader";
import { Video } from "lucide-react";

export default function VideoPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12">
        <Video className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-4xl font-bold tracking-tighter mt-4">AI Video Recognition</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Upload a short video to get an AI-powered summary. A new way to reflect on your visual diaries.
        </p>
      </div>
      <VideoUploader />
    </div>
  );
}
