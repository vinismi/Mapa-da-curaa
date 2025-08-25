"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { generateAffirmations, type GenerateAffirmationsOutput } from "@/ai/flows/generate-affirmations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send, Sparkles, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";

const formSchema = z.object({
  message: z.string().min(1, { message: "Por favor, escreva algo." }),
});

type Message = {
    role: "user" | "model" | "loading";
    content: string | GenerateAffirmationsOutput;
}

export default function ProsperitySession() {
  const [messages, setMessages] = useState<Message[]>([
    {
        role: "model",
        content: {
            response: "Bem-vindo(a) ao seu espaço sagrado de prosperidade. Estou aqui para te ouvir. O que pesa em seu coração ou o que você deseja manifestar? Sinta-se à vontade para compartilhar seus pensamentos, medos ou afirmações.",
            practical_exercise: "Para começar, respire fundo. Coloque a mão sobre o coração e sinta sua batida. Você é um ser de imenso valor, digno de toda a abundância que o universo tem a oferecer. Sinta essa verdade por um instante."
        }
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

  useEffect(() => {
    // Scroll to bottom when messages change
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const userMessage: Message = { role: "user", content: values.message };
    setMessages(prev => [...prev, userMessage, {role: "loading", content: ""}]);

    form.reset();

    try {
        const historyForAI = messages.map(msg => {
            if (msg.role === 'model' && typeof msg.content === 'object') {
                const modelContent = msg.content as GenerateAffirmationsOutput;
                let contentString = modelContent.response;
                if (modelContent.practical_exercise) {
                    contentString += `\n\nExercise: ${modelContent.practical_exercise}`;
                }
                return { role: 'model', content: contentString };
            }
            return { role: 'user', content: msg.content as string };
        }).filter(m => m.role === 'user' || m.role === 'model');


      const response = await generateAffirmations({ 
          affirmations: values.message,
          history: historyForAI.map(m => ({role: m.role, content: m.content as string}))
       });

       const aiMessage: Message = {role: "model", content: response};
       setMessages(prev => [...prev.filter(m => m.role !== 'loading'), aiMessage]);

    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Erro ao contatar o guia",
        description: "Houve um problema com sua conexão. Por favor, tente novamente.",
      });
      setMessages(prev => prev.filter(m => m.role !== 'loading'));
    } finally {
      setIsLoading(false);
    }
  }


  return (
    <div className="flex flex-col h-[65vh] w-full">
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
            <div className="space-y-6">
                {messages.map((msg, index) => {
                    if(msg.role === 'loading') {
                        return (
                             <div key={index} className="flex items-end gap-2">
                                <Avatar className="h-8 w-8 bg-primary/20 border-2 border-primary/50">
                                    <AvatarFallback><Sparkles className="text-primary"/></AvatarFallback>
                                </Avatar>
                                <div className="p-3 rounded-lg bg-card/50 max-w-md animate-pulse">
                                    <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                                </div>
                            </div>
                        )
                    }

                    if(msg.role === 'model') {
                        const content = msg.content as GenerateAffirmationsOutput;
                        return (
                            <div key={index} className="flex items-end gap-2 animate-fade-in-up">
                                <Avatar className="h-8 w-8 bg-primary/20 border-2 border-primary/50">
                                    <AvatarFallback><Wand2 className="text-primary"/></AvatarFallback>
                                </Avatar>
                                <div className="space-y-3">
                                    <div className="p-3 rounded-lg bg-card/50 max-w-md text-sm text-foreground/90">
                                        <p>{content.response}</p>
                                    </div>
                                    {content.practical_exercise && (
                                     <div className="p-3 rounded-lg border border-primary/20 bg-primary/10 max-w-md text-xs text-foreground/80 italic">
                                        <p>{content.practical_exercise}</p>
                                    </div>
                                    )}
                                </div>
                            </div>
                        )
                    }

                    return (
                        <div key={index} className="flex justify-end gap-2 animate-fade-in-up">
                            <div className="p-3 rounded-lg bg-primary text-primary-foreground max-w-md text-sm">
                                <p>{msg.content as string}</p>
                            </div>
                            <Avatar className="h-8 w-8">
                                <AvatarFallback>{'você'.charAt(0).toUpperCase()}</AvatarFallback>
                            </Avatar>
                        </div>
                    )
                })}
            </div>
        </ScrollArea>
       
       <div className="p-4 border-t border-primary/20">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center gap-2">
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input 
                        placeholder="Digite sua afirmação ou pergunta..." {...field} 
                        className="bg-background/50"
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="icon" className="rounded-full flex-shrink-0">
                {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                    <Send className="h-5 w-5" />
                )}
              </Button>
            </form>
          </Form>
       </div>
    </div>
  );
}
