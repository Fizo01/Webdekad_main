"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { userProfile } from "@/lib/data";
import type { SocialLink } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Linkedin, Twitter, Github, Globe, Cog, Sparkles, Languages } from "lucide-react";
import { SuggestBioDialog } from '@/components/ai/suggest-bio-dialog';
import { RewriteBioDialog } from '@/components/ai/rewrite-bio-dialog';

const socialIconMap = {
  linkedin: Linkedin,
  twitter: Twitter,
  github: Github,
  website: Globe,
};

function SocialLinks({ links }: { links: SocialLink[] }) {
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

export default function ProfilePage() {
  const [isProfessional, setIsProfessional] = useState(true);
  const [bio, setBio] = useState(userProfile.bio);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [rewriteOpen, setRewriteOpen] = useState(false);

  const profileData = isProfessional ? userProfile.professional : userProfile.personal;

  return (
    <div className="h-full p-4 md:p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Label htmlFor="profile-mode" className="text-sm font-medium">Personal</Label>
          <Switch
            id="profile-mode"
            checked={isProfessional}
            onCheckedChange={setIsProfessional}
          />
          <Label htmlFor="profile-mode" className="text-sm font-medium text-primary">Professional</Label>
        </div>
        <Button variant="ghost" size="icon" asChild>
          <Link href="/settings">
            <Cog className="h-6 w-6" />
            <span className="sr-only">Settings</span>
          </Link>
        </Button>
      </header>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center">
            <Avatar className="h-24 w-24 mb-4 border-2 border-primary">
              <AvatarImage src={userProfile.avatarUrl} alt={userProfile.name} data-ai-hint={userProfile.avatarHint}/>
              <AvatarFallback>{userProfile.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <h1 className="text-2xl font-bold">{userProfile.name}</h1>
            {isProfessional && (
              <>
                <p className="text-muted-foreground">{profileData.title}</p>
                <p className="text-muted-foreground">{profileData.company}</p>
              </>
            )}
            <div className="mt-4">
              <SocialLinks links={profileData.socialLinks} />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="pt-6">
          <h2 className="text-lg font-semibold mb-2">Bio</h2>
          <p className="text-muted-foreground text-sm">{bio}</p>
          <div className="flex gap-2 mt-4">
             <Button variant="outline" size="sm" onClick={() => setSuggestOpen(true)}>
              <Sparkles className="mr-2 h-4 w-4" /> Suggest
            </Button>
            <Button variant="outline" size="sm" onClick={() => setRewriteOpen(true)}>
              <Languages className="mr-2 h-4 w-4" /> Rewrite
            </Button>
          </div>
        </CardContent>
      </Card>

      {!isProfessional && (
        <Card>
          <CardContent className="pt-6">
            <h2 className="text-lg font-semibold mb-2">Interests</h2>
            <div className="flex flex-wrap gap-2">
              {(profileData as typeof userProfile.personal).interests.map((interest) => (
                <div key={interest} className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">
                  {interest}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <SuggestBioDialog
        open={suggestOpen}
        onOpenChange={setSuggestOpen}
        onSelectBio={setBio}
        currentBio={bio}
        industry={userProfile.professional.company}
        role={userProfile.professional.title}
      />

      <RewriteBioDialog
        open={rewriteOpen}
        onOpenChange={setRewriteOpen}
        onSelectBio={setBio}
        currentBio={bio}
      />
    </div>
  );
}
