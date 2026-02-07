import { motion } from "framer-motion";
import { ExternalLink, MapPin, Briefcase, Link as LinkIcon } from "lucide-react";
import type { Specialist } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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
      <div className="flex flex-col h-full relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-4">
            <Avatar className="h-14 w-14 rounded-2xl border border-white/10">
              <AvatarImage src={specialist.photoUrl || ""} />
              <AvatarFallback className="bg-secondary text-lg">
                {specialist.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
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
          </div>
          {specialist.isRemote && (
            <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold text-white uppercase tracking-wider border border-white/10">
              Удаленка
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

        <div className="flex gap-3">
          <Button
            asChild
            className="flex-1 bg-white text-black hover:bg-gray-200 font-semibold rounded-xl h-12 shadow-lg shadow-white/5 hover:shadow-white/10 transition-all active:scale-[0.98]"
          >
            <a href={profileUrl} target="_blank" rel="noopener noreferrer">
              Threads <ExternalLink className="ml-2 w-4 h-4" />
            </a>
          </Button>

          {specialist.portfolioUrl && (
            <Button
              asChild
              variant="outline"
              className="flex-1 border-white/10 hover:bg-white/5 text-white font-semibold rounded-xl h-12 transition-all active:scale-[0.98]"
            >
              <a href={specialist.portfolioUrl} target="_blank" rel="noopener noreferrer">
                Портфолио <LinkIcon className="ml-2 w-4 h-4" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
