"use client";

import { useState } from "react";
import { suggestProfileBios } from "@/ai/flows/suggest-profile-bios";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Sparkles, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface SuggestBioDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectBio: (bio: string) => void;
  currentBio: string;
  industry: string;
  role: string;
}

export function SuggestBioDialog({
  open,
  onOpenChange,
  onSelectBio,
  currentBio,
  industry,
  role,
}: SuggestBioDialogProps) {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setLoading(true);
    setSuggestions([]);
    try {
      const result = await suggestProfileBios({ industry, role });
      setSuggestions(result.bios);
    } catch (error) {
      console.error("Failed to suggest bios:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not generate bio suggestions. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (suggestion: string) => {
    onSelectBio(suggestion);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>AI Bio Suggestions</DialogTitle>
          <DialogDescription>
            Let our AI Networking Guide suggest a few options for your bio based on your role.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {loading ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : suggestions.length > 0 ? (
            <div className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="rounded-lg border p-4 text-sm text-muted-foreground hover:border-primary hover:bg-secondary cursor-pointer"
                  onClick={() => handleSelect(suggestion)}
                >
                  {suggestion}
                </div>
              ))}
            </div>
          ) : (
             <div className="rounded-lg border p-4 text-sm text-muted-foreground">
                Your current bio:
                <p className="mt-2 italic">"{currentBio}"</p>
             </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleGenerate} disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            {suggestions.length > 0 ? "Regenerate" : "Generate"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
