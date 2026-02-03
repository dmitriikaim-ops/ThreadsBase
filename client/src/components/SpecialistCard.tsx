import { motion } from "framer-motion";
import { ExternalLink, MapPin, Briefcase } from "lucide-react";
import type { Specialist } from "@shared/schema";
import { Button } from "@/components/ui/button";

interface SpecialistCardProps {
  specialist: Specialist;
  index?: number;
}

export function SpecialistCard({ specialist, index = 0 }: SpecialistCardProps) {
  const profileUrl = `https://www.threads.net/@${specialist.threadsUsername.replace('@', '')}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative overflow-hidden rounded-3xl bg-card border border-white/5 p-6 hover:border-white/10 transition-colors"
    >
      <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 0C22.3858 0 0 22.3858 0 50C0 77.6142 22.3858 100 50 100C77.6142 100 100 77.6142 100 50C100 22.3858 77.6142 0 50 0ZM50 90C27.9086 90 10 72.0914 10 50C10 27.9086 27.9086 10 50 10C72.0914 10 90 27.9086 90 50C90 72.0914 72.0914 90 50 90Z" fill="currentColor"/>
        </svg>
      </div>

      <div className="flex flex-col h-full relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold font-display text-white mb-1">
              {specialist.name}
            </h3>
            <a 
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer" 
              className="text-sm text-muted-foreground hover:text-white transition-colors flex items-center gap-1"
            >
              @{specialist.threadsUsername.replace('@', '')}
            </a>
          </div>
          {specialist.isRemote && (
            <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold text-white uppercase tracking-wider border border-white/10">
              Remote
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-3 mb-4 text-xs font-medium text-muted-foreground">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary/50">
            <Briefcase size={12} />
            {specialist.industry}
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary/50">
            <MapPin size={12} />
            {specialist.city}
          </div>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mb-6 leading-relaxed flex-grow">
          {specialist.bio}
        </p>

        <Button
          asChild
          className="w-full bg-white text-black hover:bg-gray-200 font-semibold rounded-xl h-12 shadow-lg shadow-white/5 hover:shadow-white/10 transition-all active:scale-[0.98]"
        >
          <a href={profileUrl} target="_blank" rel="noopener noreferrer">
            Visit Threads Profile <ExternalLink className="ml-2 w-4 h-4" />
          </a>
        </Button>
      </div>
    </motion.div>
  );
}
