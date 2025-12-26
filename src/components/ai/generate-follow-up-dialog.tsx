"use client";

import { useState, useEffect } from "react";
import { generateFollowUpMessage } from "@/ai/flows/generate-follow-up-messages";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Sparkles, Loader2, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface GenerateFollowUpDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  connectionName: string;
  interactionNotes: string;
  userPersona: string;
}

export function GenerateFollowUpDialog({
  open,
  onOpenChange,
  connectionName,
  interactionNotes,
  userPersona,
}: GenerateFollowUpDialogProps) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const result = await generateFollowUpMessage({ connectionName, interactionNotes, userPersona });
      setMessage(result.followUpMessage);
    } catch (error) {
      console.error("Failed to generate follow-up:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not generate message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      handleGenerate();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleCopy = () => {
    if(message) {
      navigator.clipboard.writeText(message);
      toast({ title: "Copied to clipboard!" });
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>AI-Generated Follow-up</DialogTitle>
          <DialogDescription>
            Here's a draft for a follow-up message to {connectionName}.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {loading ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : message ? (
            <div className="rounded-lg border bg-secondary p-4 text-sm text-secondary-foreground">
              {message}
            </div>
          ) : (
            <div className="text-center text-muted-foreground p-8">
                Could not generate a message. Please try again.
            </div>
          )}
        </div>
        <DialogFooter className="sm:justify-between gap-2">
          {message && <Button variant="outline" onClick={handleCopy}><Copy className="mr-2 h-4 w-4" /> Copy</Button>}
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => onOpenChange(false)}>Close</Button>
            <Button onClick={handleGenerate} disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Regenerate
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
