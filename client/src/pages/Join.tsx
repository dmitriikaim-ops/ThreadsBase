import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation } from "wouter";
import { ArrowLeft, AtSign, Loader2, Send } from "lucide-react";
import { motion } from "framer-motion";
import { insertSpecialistSchema } from "@shared/schema";
import { useCreateSpecialist } from "@/hooks/use-specialists";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Simplified schema form structure matching backend
type FormValues = {
  name: string;
  threadsUsername: string;
  industry: string;
  city: string;
  isRemote: boolean;
  bio: string;
  photoUrl: string;
  portfolioUrl: string;
};

const INDUSTRIES = [
  "Маркетинг", "PR", "Дизайн", "Разработка", "Продукт", 
  "Контент", "Стратегия", "Финансы", "Юриспруденция", "Другое"
];

export default function Join() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { mutate: createProfile, isPending } = useCreateSpecialist();

  const form = useForm<FormValues>({
    resolver: zodResolver(insertSpecialistSchema),
    defaultValues: {
      name: "",
      threadsUsername: "",
      industry: "",
      city: "",
      isRemote: false,
      bio: "",
      photoUrl: "",
      portfolioUrl: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    // Ensure @ is present
    const formattedData = {
      ...data,
      threadsUsername: data.threadsUsername.startsWith('@') 
        ? data.threadsUsername 
        : `@${data.threadsUsername}`
    };

    createProfile(formattedData, {
      onSuccess: () => {
        toast({
          title: "Профиль создан!",
          description: "Вы добавлены в каталог специалистов.",
        });
        setLocation("/directory");
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: error.message,
        });
      },
    });
  };

  return (
    <div className="min-h-screen pb-28 bg-background">
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/5 px-4 py-4">
        <div className="max-w-md mx-auto flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setLocation("/")}
            className="rounded-xl hover:bg-white/5 text-muted-foreground hover:text-white"
          >
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-xl font-display font-bold text-white">Создать профиль</h1>
        </div>
      </div>

      <main className="container mx-auto px-4 pt-8 max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Имя и фамилия</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Иван Иванов" 
                        {...field} 
                        className="h-12 bg-secondary/30 border-transparent focus:border-white/20 rounded-xl"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="threadsUsername"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Никнейм в Threads</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input 
                          placeholder="username" 
                          {...field} 
                          className="pl-10 h-12 bg-secondary/30 border-transparent focus:border-white/20 rounded-xl"
                        />
                      </div>
                    </FormControl>
                    <FormDescription className="text-xs text-muted-foreground">
                      Это создаст ссылку на ваш профиль в Threads
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="industry"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Сфера</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-12 bg-secondary/30 border-transparent focus:ring-white/20 rounded-xl">
                            <SelectValue placeholder="Выбрать" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-card border-white/10 text-white">
                          {INDUSTRIES.map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Город</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Москва" 
                          {...field} 
                          className="h-12 bg-secondary/30 border-transparent focus:border-white/20 rounded-xl"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="isRemote"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-xl border border-white/5 bg-secondary/20 p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base text-white font-medium">Удаленка</FormLabel>
                      <FormDescription className="text-xs text-muted-foreground">
                        Рассматриваете удаленную работу?
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="data-[state=checked]:bg-white"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="photoUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Ссылка на фото</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="https://example.com/photo.jpg" 
                        {...field} 
                        className="h-12 bg-secondary/30 border-transparent focus:border-white/20 rounded-xl"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="portfolioUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Ссылка на портфолио</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="https://behance.net/..." 
                        {...field} 
                        className="h-12 bg-secondary/30 border-transparent focus:border-white/20 rounded-xl"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="bio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">О себе</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Расскажите о своем опыте и навыках..." 
                        className="min-h-[100px] bg-secondary/30 border-transparent focus:border-white/20 rounded-xl resize-none"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                disabled={isPending}
                className="w-full h-14 text-base font-bold rounded-2xl bg-white text-black hover:bg-gray-200 shadow-lg shadow-white/10 mt-8"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Создание...
                  </>
                ) : (
                  <>
                    Опубликовать анкету
                    <Send className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          </Form>
        </motion.div>
      </main>
    </div>
  );
}
