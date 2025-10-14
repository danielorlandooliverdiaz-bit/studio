
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Chatbot } from "./_components/chatbot";
import { ContactForm } from "./_components/contact-form";
import { Bot, Mail } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="max-w-2xl mx-auto">
        <Tabs defaultValue="ai_assistant" className="w-full">
          <Card className="h-[85vh] md:h-[75vh] flex flex-col">
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-4xl">
                Get in Touch
              </CardTitle>
              <CardDescription className="text-lg">
                Choose your preferred method of contact below.
              </CardDescription>
              <TabsList className="grid w-full grid-cols-2 mt-4 max-w-sm mx-auto">
                <TabsTrigger value="ai_assistant">
                  <Bot className="mr-2 h-4 w-4" />
                  AI Assistant
                </TabsTrigger>
                <TabsTrigger value="form">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Form
                </TabsTrigger>
              </TabsList>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col p-0">
              <TabsContent value="ai_assistant" className="flex-grow flex flex-col m-0">
                <Chatbot />
              </TabsContent>
              <TabsContent value="form" className="m-0">
                <ContactForm />
              </TabsContent>
            </CardContent>
          </Card>
        </Tabs>
      </div>
    </div>
  );
}
