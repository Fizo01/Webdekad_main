"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { posts as initialPosts, stories } from "@/lib/data";
import type { Post, Story } from "@/lib/types";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

function StoryReel() {
  return (
    <div className="bg-card py-3 sm:rounded-t-lg">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-4 px-4">
          {stories.map((story) => (
            <figure key={story.id} className="shrink-0">
              <div className="flex flex-col items-center gap-1">
                <Avatar className="h-16 w-16 border-2 border-pink-500 p-0.5">
                  <AvatarImage src={story.author.avatarUrl} data-ai-hint={story.author.avatarHint} alt={story.author.name} />
                  <AvatarFallback>{story.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <figcaption className="text-xs text-muted-foreground w-16 truncate text-center">
                  {story.author.name}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="hidden" />
      </ScrollArea>
    </div>
  )
}

function PostCard({ post: initialPost }: { post: Post }) {
  const [post, setPost] = useState(initialPost);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setPost(prev => ({
      ...prev,
      likes: isLiked ? prev.likes - 1 : prev.likes + 1,
    }));
  };
  
  return (
    <Card className="rounded-none sm:rounded-lg">
      <CardHeader className="flex-row items-center gap-4 p-4">
        <Link href={`/connections/${post.author.id}`}>
          <Avatar className="h-10 w-10 border">
            <AvatarImage src={post.author.avatarUrl} alt={post.author.name} data-ai-hint={post.author.avatarHint} />
            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </Link>
        <div className="flex-1">
          <Link href={`/connections/${post.author.id}`} className="font-semibold hover:underline">
            {post.author.name}
          </Link>
          <p className="text-xs text-muted-foreground">{post.author.title} at {post.author.company}</p>
        </div>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="relative aspect-square w-full">
            <Image 
                src={post.imageUrl}
                alt={`Post by ${post.author.name}`}
                fill
                className="object-cover"
                data-ai-hint={post.imageHint}
            />
        </div>
      </CardContent>

      <CardFooter className="flex flex-col items-start p-4 gap-2">
        <div className="flex w-full justify-between">
            <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={handleLike}>
                    <Heart className={cn("h-6 w-6", isLiked && "fill-red-500 text-red-500")} />
                </Button>
                <Button variant="ghost" size="icon">
                    <MessageCircle className="h-6 w-6" />
                </Button>
                <Button variant="ghost" size="icon">
                    <Send className="h-6 w-6" />
                </Button>
            </div>
            <Button variant="ghost" size="icon">
                <Bookmark className="h-6 w-6" />
            </Button>
        </div>

        <p className="font-semibold text-sm">{post.likes.toLocaleString()} likes</p>

        <p className="text-sm">
            <Link href={`/connections/${post.author.id}`} className="font-semibold hover:underline">
                {post.author.name}
            </Link>{" "}
            {post.caption}
        </p>
        
        <Link href="#" className="text-sm text-muted-foreground">
            View all {post.comments.length} comments
        </Link>
        
        <div className="flex w-full gap-2 pt-2">
            <Input placeholder="Add a comment..." className="h-8 flex-1" />
            <Button variant="ghost" size="sm">Post</Button>
        </div>
      </CardFooter>
    </Card>
  )
}

export default function FeedPage() {
    return (
        <div className="h-full flex flex-col">
            <header className="sticky top-0 z-10 border-b bg-card p-4 flex items-center justify-between">
                <h1 className="text-2xl font-bold font-headline">Dekad</h1>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                        <Heart className="h-6 w-6" />
                    </Button>
                    <Button variant="ghost" size="icon">
                        <MessageCircle className="h-6 w-6" />
                    </Button>
                </div>
            </header>
            <div className="flex-1 overflow-y-auto space-y-4 bg-muted/40">
                <StoryReel />
                {initialPosts.map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    )
}
