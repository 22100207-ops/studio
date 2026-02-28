
"use client"

export function PulseLoader() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-4 h-4 rounded-full bg-primary animate-pulse" />
      <div className="w-4 h-4 rounded-full bg-primary animate-pulse [animation-delay:200ms]" />
      <div className="w-4 h-4 rounded-full bg-primary animate-pulse [animation-delay:400ms]" />
    </div>
  );
}
