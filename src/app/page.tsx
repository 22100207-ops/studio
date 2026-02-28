"use client"

import { GlassContainer } from "@/components/GlassContainer";
import { AttendanceDashboard } from "@/components/AttendanceDashboard";
import { AddPersonForm } from "@/components/AddPersonForm";
import { RosterItem } from "@/components/RosterItem";
import { useAttendance } from "@/hooks/use-attendance";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { PulseLoader } from "@/components/PulseLoader";
import { useEffect, useState } from "react";

export default function PunctualPulse() {
  const { 
    roster, 
    stats, 
    addPerson, 
    updatePersonName, 
    updatePersonStatus, 
    removePerson,
    isLoaded 
  } = useAttendance();

  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const bgImage = PlaceHolderImages.find(img => img.id === 'app-background');

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <PulseLoader />
      </div>
    );
  }

  return (
    <main 
      className="min-h-screen relative flex items-center justify-center p-4 md:p-8 overflow-hidden font-body"
      style={{
        backgroundImage: `url(${bgImage?.imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark semi-transparent overlay */}
      <div className="absolute inset-0 bg-black/40 z-0" />

      <div className="relative z-10 w-full max-w-4xl animate-in fade-in zoom-in duration-500">
        <header className="text-center mb-8 text-white">
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-2 tracking-tight">
            Punctual Pulse
          </h1>
          <p className="text-white/80 text-lg">Smart Attendance Tracker & Insights</p>
        </header>

        <GlassContainer>
          <AttendanceDashboard stats={stats} />
          
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-4 text-foreground/80 flex items-center gap-2">
              Add Team Member
            </h2>
            <AddPersonForm onAdd={addPerson} />
          </div>

          <Separator className="bg-white/20 mb-6" />

          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-foreground/80">Roster Management</h2>
              <span className="text-sm font-medium text-muted-foreground bg-white/30 px-3 py-1 rounded-full border border-white/20">
                {roster.length} Entries
              </span>
            </div>

            <ScrollArea className="h-[400px] pr-4">
              {roster.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full py-20 text-muted-foreground text-center">
                  <div className="p-4 rounded-full bg-white/20 mb-4">
                    <svg className="w-12 h-12 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <p className="text-lg font-medium">No one in the roster yet.</p>
                  <p className="text-sm">Add a name above to start tracking attendance.</p>
                </div>
              ) : (
                <div className="grid gap-3 group">
                  {roster.map((person) => (
                    <RosterItem
                      key={person.id}
                      person={person}
                      onUpdateName={updatePersonName}
                      onUpdateStatus={updatePersonStatus}
                      onRemove={removePerson}
                    />
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        </GlassContainer>

        <footer className="mt-8 text-center text-white/50 text-sm">
          <p>© {currentYear || '...'} Punctual Pulse. Built for efficiency.</p>
        </footer>
      </div>
    </main>
  );
}
