"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { generateAffirmations, type GenerateAffirmationsOutput } from "@/ai/flows/generate-affirmations";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { Loader2, Wand2 } from "lucide-react";

const formSchema = z.object({
  affirmations: z.string().min(10, { message: "Por favor, escreva pelo menos 10 caracteres." }),
});

export default function ProsperitySession() {
  const [aiResponse, setAiResponse] = useState<GenerateAffirmationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      affirmations: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAiResponse(null);
    try {
      const response = await generateAffirmations({ affirmations: values.affirmations });
      setAiResponse(response);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Erro ao gerar resposta",
        description: "Houve um problema com sua conexão. Por favor, tente novamente.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  if(aiResponse) {
    return (
        <div className="space-y-4 text-left animate-fade-in-up">
            <h3 className="text-center font-headline text-2xl text-primary">Sua Sabedoria Desbloqueada</h3>
            <Card>
                <CardHeader>
                    <CardTitle>Conselho Personalizado</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>{aiResponse.advice}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Meditação para Abundância</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="whitespace-pre-line">{aiResponse.meditation}</p>
                </CardContent>
            </Card>
        </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center">
        <Image src="https://placehold.co/600x400.png" alt="Vídeo sobre prosperidade" width={600} height={400} data-ai-hint="gold spiritual" />
      </div>
      <p className="text-center text-lg">
        Assista ao vídeo para entender como desbloquear a prosperidade através do alinhamento espiritual.
      </p>
      <div className="p-4 border rounded-lg bg-background/50">
        <h3 className="font-headline text-xl text-center mb-2">Exercício Interativo</h3>
        <p className="text-muted-foreground text-center mb-4">
          Escreva algumas afirmações de prosperidade. Com base nelas, o guia espiritual irá gerar uma resposta personalizada com conselhos e uma meditação.
        </p>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="affirmations"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Suas Afirmações de Prosperidade</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Ex: 'Eu sou um imã para a prosperidade e a abundância flui para mim facilmente.'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Gerando...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Receber Conselho do Guia
                </>
              )}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
