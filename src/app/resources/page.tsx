import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Video, Zap } from "lucide-react";
import Link from "next/link";

// Mock data, to be replaced with data from Firestore `resources` collection
const resources = [
    {
        id: "res1",
        type: "article",
        title: "Understanding Anxiety: A Beginner's Guide",
        description: "Learn about the common symptoms of anxiety and simple grounding techniques.",
        link: "#"
    },
    {
        id: "res2",
        type: "video",
        title: "5-Minute Guided Meditation for Stress Relief",
        description: "Follow this short guided meditation to calm your mind and reduce stress.",
        link: "#"
    },
    {
        id: "res3",
        type: "tool",
        title: "Breathing Exercise Tool",
        description: "Use this interactive tool to practice box breathing, a powerful relaxation technique.",
        link: "#"
    },
    {
        id: "res4",
        type: "article",
        title: "The Link Between Sleep and Mental Health",
        description: "Discover why good sleep is crucial for your emotional well-being.",
        link: "#"
    },
];

const resourceIcons = {
    article: <BookOpen className="h-6 w-6 text-accent" />,
    video: <Video className="h-6 w-6 text-accent" />,
    tool: <Zap className="h-6 w-6 text-accent" />,
}

export default function ResourcesPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter">Resources</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          A curated list of articles, videos, and tools to support your mental wellness journey.
        </p>
      </div>

      <div className="grid gap-6 max-w-4xl mx-auto">
        {resources.map((resource) => (
          <Link href={resource.link} key={resource.id} legacyBehavior>
            <a className="block hover:no-underline">
                <Card className="hover:border-primary/50 hover:shadow-md transition-all duration-200">
                    <CardHeader className="flex flex-row items-start gap-4">
                        <div>{resourceIcons[resource.type as keyof typeof resourceIcons]}</div>
                        <div className="flex-1">
                            <CardTitle className="text-xl">{resource.title}</CardTitle>
                            <CardDescription className="pt-2">{resource.description}</CardDescription>
                        </div>
                    </CardHeader>
                </Card>
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
}
