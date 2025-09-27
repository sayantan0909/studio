import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { communityPosts } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

export default function CommunityPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter">Community Forum</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          A place to share, connect, and support each other. Please be respectful and kind.
        </p>
      </div>

      <div className="grid gap-8 max-w-4xl mx-auto">
        {communityPosts.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <CardTitle>{post.title}</CardTitle>
              <CardDescription className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
                    <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span>{post.author.name}</span>
                </div>
                <span>•</span>
                <span>{formatDate(post.date)}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground line-clamp-3">{post.content}</p>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
              <div className="flex items-center gap-1 text-muted-foreground text-sm">
                <MessageCircle className="h-4 w-4" />
                <span>{post.commentCount} comments</span>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
