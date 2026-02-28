
"use client"

import { useState } from "react";
import { Pencil, Trash2, Check, X } from "lucide-react";
import { Person, AttendanceStatus } from "@/hooks/use-attendance";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { AIActionSuggestion } from "./AIActionSuggestion";
import { cn } from "@/lib/utils";

interface Props {
  person: Person;
  onUpdateName: (id: string, name: string) => void;
  onUpdateStatus: (id: string, status: AttendanceStatus) => void;
  onRemove: (id: string) => void;
}

export function RosterItem({ person, onUpdateName, onUpdateStatus, onRemove }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(person.name);

  const handleSave = () => {
    if (editName.trim()) {
      onUpdateName(person.id, editName.trim());
      setIsEditing(false);
    }
  };

  const statusOptions: AttendanceStatus[] = ['Present', 'Late', 'Absent'];

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl border border-white/30 bg-white/40 hover:bg-white/60 transition-all gap-4">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {isEditing ? (
          <div className="flex items-center gap-2 flex-1">
            <Input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="h-8 bg-white/80"
              autoFocus
            />
            <Button size="icon" variant="ghost" className="h-8 w-8 text-present" onClick={handleSave}>
              <Check className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => {
              setIsEditing(false);
              setEditName(person.name);
            }}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="font-semibold text-foreground truncate">{person.name}</span>
            <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 md:opacity-100" onClick={() => setIsEditing(true)}>
              <Pencil className="h-3 w-3" />
            </Button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
        <div className="flex bg-white/50 p-1 rounded-lg border border-white/30 shadow-sm mr-2">
          {statusOptions.map((status) => (
            <button
              key={status}
              onClick={() => onUpdateStatus(person.id, status)}
              className={cn(
                "px-3 py-1 text-xs font-semibold rounded-md transition-all",
                person.status === status 
                  ? status === 'Present' ? "bg-present text-white shadow-sm"
                    : status === 'Late' ? "bg-late text-white shadow-sm"
                    : "bg-absent text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/50"
              )}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <AIActionSuggestion personName={person.name} status={person.status} />
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-destructive hover:text-destructive hover:bg-destructive/10 h-8 w-8"
            onClick={() => onRemove(person.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
