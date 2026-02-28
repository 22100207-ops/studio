
"use client"

import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { attendanceFollowUpAssistant } from "@/ai/flows/attendance-follow-up-assistant";
import { AttendanceStatus } from "@/hooks/use-attendance";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Props {
  personName: string;
  status: AttendanceStatus;
}

export function AIActionSuggestion({ personName, status }: Props) {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);

  const handleGetSuggestion = async () => {
    setLoading(true);
    try {
      const result = await attendanceFollowUpAssistant({ personName, attendanceStatus: status });
      setSuggestion(result.suggestion);
    } catch (error) {
      console.error("AI Assistant error", error);
      setSuggestion("Failed to get suggestion. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog onOpenChange={(open) => !open && setSuggestion(null)}>
      <DialogTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-primary hover:text-primary/80 hover:bg-primary/10 h-8 w-8"
          title="AI Suggestions"
          onClick={handleGetSuggestion}
        >
          <Sparkles className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Follow-up Assistant
          </DialogTitle>
        </DialogHeader>
        <div className="py-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center gap-4 py-8 text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin" />
              <p>Analyzing status for {personName}...</p>
            </div>
          ) : suggestion ? (
            <div className="bg-muted p-4 rounded-lg space-y-3">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Suggestion for {personName} ({status}):</p>
              <p className="text-base leading-relaxed italic">{suggestion}</p>
            </div>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
