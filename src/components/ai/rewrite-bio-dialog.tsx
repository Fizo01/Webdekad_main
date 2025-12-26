"use client";

import { useState } from "react";
import { rewriteBioInMultipleLanguages } from "@/ai/flows/rewrite-bio-in-multiple-languages";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Languages, Loader2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface RewriteBioDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectBio: (bio: string) => void;
  currentBio: string;
}

const availableLanguages = ["Spanish", "French", "German", "Mandarin", "Japanese"];

export function RewriteBioDialog({
  open,
  onOpenChange,
  onSelectBio,
  currentBio,
}: RewriteBioDialogProps) {
  const [loading, setLoading] = useState(false);
  const [rewrittenBio, setRewrittenBio] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("");
  const { toast } = useToast();

  const handleRewrite = async () => {
    if (!selectedLanguage) {
      toast({
        variant: "destructive",
        title: "No Language Selected",
        description: "Please select a language to rewrite your bio in.",
      });
      return;
    }

    setLoading(true);
    setRewrittenBio(null);
    try {
      const result = await rewriteBioInMultipleLanguages({
        bio: currentBio,
        languages: [selectedLanguage],
      });
      setRewrittenBio(result[selectedLanguage.toLowerCase()]);
    } catch (error) {
      console.error("Failed to rewrite bio:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not rewrite bio. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = () => {
    if (rewrittenBio) {
      onSelectBio(rewrittenBio);
      onOpenChange(false);
    }
  };
  
  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      setRewrittenBio(null);
      setSelectedLanguage("");
    }
    onOpenChange(isOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rewrite Bio in Another Language</DialogTitle>
          <DialogDescription>
            Make your profile more accessible by translating your bio.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <Select onValueChange={setSelectedLanguage} value={selectedLanguage}>
            <SelectTrigger>
              <SelectValue placeholder="Select a language" />
            </SelectTrigger>
            <SelectContent>
              {availableLanguages.map((lang) => (
                <SelectItem key={lang} value={lang}>
                  {lang}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {loading ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : rewrittenBio ? (
            <div
              className="rounded-lg border p-4 text-sm text-muted-foreground"
            >
              {rewrittenBio}
            </div>
          ) : (
            <div className="rounded-lg border p-4 text-sm text-muted-foreground">
             Your current bio:
             <p className="mt-2 italic">"{currentBio}"</p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => handleOpenChange(false)}>Cancel</Button>
          {rewrittenBio ? (
             <Button onClick={handleSelect}>Use This Bio</Button>
          ) : (
            <Button onClick={handleRewrite} disabled={loading || !selectedLanguage}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Languages className="mr-2 h-4 w-4" />}
              Rewrite
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
