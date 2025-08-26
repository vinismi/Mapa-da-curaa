
"use client";

import { useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { GenerateAffirmationsOutput } from "@/ai/flows/generate-affirmations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Loader2, Send, Sparkles, Wand2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";

const formSchema = z.object({
  message: z.string().min(1, { message: "Por favor, escreva algo." }),
});

export type Message = {
    role: "user" | "model" | "loading";
    content: string | GenerateAffirmationsOutput;
}

interface ProsperitySessionProps {
    messages: Message[];
    onSubmit: (message: string) => Promise<void>;
    isLoading: boolean;
}

export default function ProsperitySession({ messages, onSubmit, isLoading }: ProsperitySessionProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);


  async function handleFormSubmit(values: z.infer<typeof formSchema>) {
    await onSubmit(values.message);
    form.reset();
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
                                        <p className="whitespace-pre-line">{content.response}</p>
                                    </div>
                                    {content.practical_exercise && (
                                     <div className="p-3 rounded-lg border border-primary/20 bg-primary/10 max-w-md text-xs text-foreground/80 italic">
                                        <p className="whitespace-pre-line">{content.practical_exercise}</p>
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
            <form onSubmit={form.handleSubmit(handleFormSubmit)} className="flex items-center gap-2">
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
