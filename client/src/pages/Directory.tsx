import { useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, MapPin, Globe } from "lucide-react";
import { useSpecialists } from "@/hooks/use-specialists";
import { SpecialistCard } from "@/components/SpecialistCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

// Common industries for dropdown
const INDUSTRIES = [
  "Маркетинг", "PR", "Дизайн", "Разработка", "Продукт", 
  "Контент", "Стратегия", "Финансы", "Юриспруденция"
];

// Major cities for dropdown
const CITIES = [
  "Москва", "Санкт-Петербург", "Ереван", "Тбилиси", 
  "Берлин", "Дубай", "Лимассол", "Удаленка"
];

export default function Directory() {
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState<string>("all");
  const [city, setCity] = useState<string>("all");
  const [isRemote, setIsRemote] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const { data: specialists, isLoading, error } = useSpecialists({
    search,
    industry,
    city,
    isRemote
  });

  return (
    <div className="min-h-screen pb-28 bg-background">
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/5 px-6 py-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-display font-bold text-white">Каталог</h1>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
              className={`rounded-xl hover:bg-white/5 transition-colors ${showFilters ? 'bg-white/10 text-white' : 'text-muted-foreground'}`}
            >
              <SlidersHorizontal size={20} />
            </Button>
          </div>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Поиск по имени, навыкам..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-12 bg-secondary/30 border-none rounded-xl text-white placeholder:text-muted-foreground/50 focus-visible:ring-1 focus-visible:ring-white/20"
            />
          </div>

          <motion.div
            initial={false}
            animate={{ height: showFilters ? "auto" : 0, opacity: showFilters ? 1 : 0 }}
            className="overflow-hidden"
          >
            <div className="pb-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Select value={industry} onValueChange={setIndustry}>
                  <SelectTrigger className="bg-secondary/30 border-none rounded-xl h-11 text-sm">
                    <SelectValue placeholder="Индустрия" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-white/10 text-white">
                    <SelectItem value="all">Все сферы</SelectItem>
                    {INDUSTRIES.map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}
                  </SelectContent>
                </Select>

                <Select value={city} onValueChange={setCity}>
                  <SelectTrigger className="bg-secondary/30 border-none rounded-xl h-11 text-sm">
                    <SelectValue placeholder="Город" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-white/10 text-white">
                    <SelectItem value="all">Все города</SelectItem>
                    {CITIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <Globe size={16} className="text-muted-foreground" />
                  <Label htmlFor="remote-mode" className="text-sm font-medium text-muted-foreground">Только удаленка</Label>
                </div>
                <Switch 
                  id="remote-mode"
                  checked={isRemote}
                  onCheckedChange={setIsRemote}
                  className="data-[state=checked]:bg-white"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 pt-6 max-w-md">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-48 rounded-3xl bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12 text-muted-foreground">
            <p>Ошибка загрузки каталога. Попробуйте позже.</p>
          </div>
        ) : specialists?.length === 0 ? (
          <div className="text-center py-20 px-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-6">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Ничего не найдено</h3>
            <p className="text-muted-foreground mb-6">
              Попробуйте изменить параметры фильтрации или поисковый запрос.
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearch("");
                setIndustry("all");
                setCity("all");
                setIsRemote(false);
              }}
              className="rounded-xl border-white/10 hover:bg-white/5"
            >
              Сбросить фильтры
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {specialists?.map((specialist, i) => (
              <SpecialistCard key={specialist.id} specialist={specialist} index={i} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
