import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Globe, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Welcome() {
  return (
    <div className="min-h-screen pb-24 relative overflow-hidden bg-background">
      {/* Background Gradient Blob */}
      <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[80%] bg-gradient-to-b from-blue-900/10 via-purple-900/5 to-transparent rounded-[100%] blur-3xl pointer-events-none" />

      <main className="relative z-10 container mx-auto px-6 pt-20 max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <div className="inline-flex items-center justify-center p-3 mb-8 rounded-2xl bg-white/5 ring-1 ring-white/10 shadow-xl shadow-black/20">
            <Globe className="w-8 h-8 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white leading-[1.1] mb-6">
            Threads <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40">
              Professional
            </span>
          </h1>
          
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            Профессиональная сеть для сообщества Threads. Находите таланты, общайтесь с экспертами и заявляйте о себе.
          </p>

          <div className="grid grid-cols-1 gap-4 mb-12">
            {[
              { icon: Users, title: "Коннект", desc: "Находите специалистов в своей области" },
              { icon: Zap, title: "Профиль", desc: "Создайте свою профессиональную карточку" },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                className="flex items-center p-4 rounded-2xl bg-card border border-white/5 backdrop-blur-sm"
              >
                <div className="p-2.5 rounded-xl bg-white/5 mr-4 text-white">
                  <feature.icon size={20} />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-white text-sm">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <Link href="/join">
              <Button className="w-full h-14 text-base font-bold rounded-2xl bg-white text-black hover:bg-gray-200 shadow-lg shadow-white/10 transition-all hover:scale-[1.02] active:scale-[0.98]">
                Создать профиль <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            
            <Link href="/directory">
              <Button variant="ghost" className="w-full h-14 text-base font-medium rounded-2xl text-muted-foreground hover:text-white hover:bg-white/5 transition-all">
                Каталог специалистов
              </Button>
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
