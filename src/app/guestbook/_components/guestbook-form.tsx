
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { handleGuestbookForm } from "../actions";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters.").max(50, "Name is too long."),
  message: z.string().min(5, "Message must be at least 5 characters.").max(500, "Message is too long."),
});

export function GuestbookForm({ onEntryAdded }: { onEntryAdded: () => void }) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const result = await handleGuestbookForm(values);
    if (result.success) {
      toast({
        title: "Message Submitted!",
        description: "Thank you for signing the guestbook. Your message is being reviewed.",
      });
      form.reset();
      onEntryAdded();
    } else {
      toast({
        variant: "destructive",
        title: "Something went wrong",
        description: result.message,
      });
    }
  }

  return (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline text-primary text-glow">Sign the Guestbook</CardTitle>
            <CardDescription>Leave your mark on the digital wall.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name / Handle</FormLabel>
                      <FormControl>
                        <Input placeholder="Your alias..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Your message here..."
                          className="min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? "Submitting..." : "Submit Entry"}
                </Button>
              </form>
            </Form>
        </CardContent>
    </Card>
  );
}
