
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Chatbot } from "./_components/chatbot";
import { Bot } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="max-w-2xl mx-auto">
        <Card className="h-[80vh] md:h-[70vh] flex flex-col">
          <CardHeader className="text-center">
            <div className="flex justify-center items-center gap-2">
                <Bot className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-4xl">
                AI Assistant
                </CardTitle>
            </div>
            <CardDescription className="text-lg">
              Ask me anything about my skills, experience, or projects.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col">
            <Chatbot />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
