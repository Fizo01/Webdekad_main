"use client";

import { useState } from "react";
import { connections, userProfile } from "@/lib/data";
import type { SocialLink } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Linkedin, Twitter, Github, Globe, Sparkles } from "lucide-react";
import Header from "@/components/header";
import { GenerateFollowUpDialog } from "@/components/ai/generate-follow-up-dialog";

const socialIconMap = {
  linkedin: Linkedin,
  twitter: Twitter,
  github: Github,
  website: Globe,
};

function SocialLinks({ links }: { links: SocialLink[] }) {
  if (!links || links.length === 0) return null;
  return (
    <div className="flex gap-4">
      {links.map((link) => {
        const Icon = socialIconMap[link.platform];
        return (
          <Button key={link.platform} variant="outline" size="icon" asChild>
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              <Icon className="h-5 w-5" />
            </a>
          </Button>
        );
      })}
    </div>
  );
}

export default function ConnectionDetailPage({ params }: { params: { id: string } }) {
  const connection = connections.find((c) => c.id === params.id);
  const [notes, setNotes] = useState(connection?.notes || '');
  const [tags, setTags] = useState(connection?.tags?.join(', ') || '');
  const [isFollowUpOpen, setFollowUpOpen] = useState(false);

  if (!connection) {
    return (
      <div className="h-full flex flex-col">
        <Header title="Not Found" />
        <div className="flex-1 flex items-center justify-center">
          <p>Connection not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <Header title={connection.name} backHref="/connections" />
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <Avatar className="h-24 w-24 mb-4 border-2 border-primary">
                <AvatarImage src={connection.avatarUrl} alt={connection.name} data-ai-hint={connection.avatarHint} />
                <AvatarFallback>{connection.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <h1 className="text-2xl font-bold">{connection.name}</h1>
              <p className="text-muted-foreground">{connection.title}</p>
              <p className="text-muted-foreground">{connection.company}</p>
              <div className="mt-4">
                <SocialLinks links={connection.socialLinks} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h2 className="text-lg font-semibold mb-2">About</h2>
            <p className="text-muted-foreground text-sm">{connection.bio}</p>
            <p className="text-xs text-muted-foreground mt-4">Connected on {new Date(connection.dateMet).toLocaleDateString()}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <div>
              <label className="text-lg font-semibold mb-2 block">Notes</label>
              <Textarea
                placeholder="Add notes about your interaction..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
             <div className="flex gap-2 justify-end">
                <Button variant="outline" size="sm" onClick={() => setFollowUpOpen(true)} disabled={!notes}>
                  <Sparkles className="mr-2 h-4 w-4" /> Generate Follow-up
                </Button>
                <Button size="sm">Save Notes</Button>
            </div>
            <div>
              <label className="text-lg font-semibold mb-2 block">Tags</label>
              <Input
                placeholder="Add tags, separated by commas"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      </div>
      <GenerateFollowUpDialog
        open={isFollowUpOpen}
        onOpenChange={setFollowUpOpen}
        connectionName={connection.name}
        interactionNotes={notes}
        userPersona={userProfile.professional.title}
      />
    </div>
  );
}
