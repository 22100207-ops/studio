
import { cn } from "@/lib/utils";

interface GlassContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function GlassContainer({ children, className }: GlassContainerProps) {
  return (
    <div className={cn("glass-morphism rounded-2xl p-6 md:p-8 overflow-hidden", className)}>
      {children}
    </div>
  );
}
