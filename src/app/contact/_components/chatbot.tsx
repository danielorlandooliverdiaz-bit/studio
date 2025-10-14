
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import React, { useState, useRef, useEffect } from "react";
import { Bot, Send, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { handleAskMeAnything } from "../actions";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

type Message = {
  role: "user" | "bot";
  text: string;
};

const LoadingBubble = () => (
    <div className="flex items-center space-x-2">
        <div className="w-2 h-2 rounded-full bg-primary/50 animate-pulse"></div>
        <div className="w-2 h-2 rounded-full bg-primary/50 animate-pulse" style={{animationDelay: '0.2s'}}></div>
        <div className="w-2 h-2 rounded-full bg-primary/50 animate-pulse" style={{animationDelay: '0.4s'}}></div>
    </div>
)

export function Chatbot() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
        { role: 'bot', text: "Hello! I'm an AI assistant. Ask me anything about this portfolio, the owner's skills, or their professional experience." }
    ]);
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            setTimeout(() => {
                viewport.scrollTop = viewport.scrollHeight;
            }, 100);
        }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const userMessage: Message = { role: "user", text: values.message };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();

    // Map Message[] to the expected history format for the action
    // Exclude the last message which is the user's current question
    const history = messages.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }],
    }));

    const result = await handleAskMeAnything(history, values);
    
    if (result.success && result.answer) {
      setMessages((prev) => [...prev, { role: "bot", text: result.answer }]);
    } else {
      toast({
        variant: "destructive",
        title: "Something went wrong",
        description: result.message,
      });
      // remove the user's message if the call fails
      setMessages(prev => prev.filter(m => m !== userMessage));
    }
    setIsLoading(false);
  }

  return (
    <div className="flex flex-col h-full w-full">
      <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn(
                "flex items-start gap-3",
                message.role === "user" ? "justify-end" : ""
              )}
            >
              {message.role === "bot" && (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary flex-shrink-0">
                  <Bot className="h-5 w-5" />
                </div>
              )}
              <div
                className={cn(
                  "rounded-lg px-4 py-2 text-sm max-w-[80%]",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                )}
              >
                {message.text}
              </div>
              {message.role === "user" && (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted flex-shrink-0">
                  <User className="h-5 w-5" />
                </div>
              )}
            </div>
          ))}
           {isLoading && (
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary flex-shrink-0">
                  <Bot className="h-5 w-5" />
                </div>
                <div className="rounded-lg px-4 py-2 text-sm max-w-[80%] bg-muted flex items-center">
                    <LoadingBubble />
                </div>
              </div>
            )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex items-center gap-2"
          >
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <Input placeholder="Ask a question..." {...field} disabled={isLoading} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="icon" disabled={isLoading}>
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
