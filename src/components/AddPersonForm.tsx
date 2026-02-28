
"use client"

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AddPersonForm({ onAdd }: { onAdd: (name: string) => void }) {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd(name.trim());
      setName("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-8">
      <Input
        type="text"
        placeholder="Enter full name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="flex-1 bg-white/50 backdrop-blur-sm border-white/30"
      />
      <Button type="submit" className="bg-primary hover:bg-primary/90">
        <Plus className="h-4 w-4 mr-2" />
        Add to Roster
      </Button>
    </form>
  );
}
