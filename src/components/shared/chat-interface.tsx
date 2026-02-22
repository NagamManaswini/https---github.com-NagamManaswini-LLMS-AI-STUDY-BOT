'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { Bot, LoaderCircle, SendHorizonal, User, CornerDownLeft } from 'lucide-react';
import { getChatResponse, type ChatState } from '@/app/actions';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="icon" disabled={pending}>
      {pending ? (
        <LoaderCircle className="animate-spin" />
      ) : (
        <SendHorizonal />
      )}
      <span className="sr-only">Send message</span>
    </Button>
  );
}

export function ChatInterface() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content:
        "Hello! I'm StudyBuddy AI. Ask me anything to get help with your studies.",
    },
  ]);

  const [state, formAction, isPending] = useActionState<ChatState, FormData>(
    getChatResponse,
    { form: { message: '' } }
  );

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }

    if (state.response) {
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          id: prevMessages.length + 1,
          role: 'assistant',
          content: state.response!,
        },
      ]);
      formRef.current?.reset();
    }
  }, [state, toast]);
  
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleFormSubmit = (formData: FormData) => {
    const messageContent = formData.get('message') as string;
    if (!messageContent.trim()) return;

    setMessages((prevMessages) => [
      ...prevMessages,
      {
        id: prevMessages.length + 1,
        role: 'user',
        content: messageContent,
      },
    ]);

    formAction(formData);
  };

  return (
    <div className="flex flex-col h-[70vh] w-full">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex items-start gap-4',
                message.role === 'user' && 'justify-end'
              )}
            >
              {message.role === 'assistant' && (
                <Avatar className="w-8 h-8 border">
                  <AvatarFallback>
                    <Bot />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-md p-3 rounded-lg shadow-sm',
                  message.role === 'user'
                    ? 'bg-primary/80 text-primary-foreground rounded-br-none'
                    : 'bg-card border rounded-bl-none'
                )}
              >
                <p className="text-sm">{message.content}</p>
              </div>
              {message.role === 'user' && (
                <Avatar className="w-8 h-8 border">
                  <AvatarFallback>
                    <User />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
           {isPending && (
            <div className="flex items-start gap-4">
              <Avatar className="w-8 h-8 border">
                <AvatarFallback>
                  <Bot />
                </AvatarFallback>
              </Avatar>
              <div className="max-w-md p-3 rounded-lg shadow-sm bg-card border rounded-bl-none animate-pulse">
                <LoaderCircle className="animate-spin text-muted-foreground" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 bg-card border-t">
        <form
          ref={formRef}
          action={handleFormSubmit}
          className="flex items-center gap-2"
        >
          <Input
            name="message"
            placeholder="Ask a question..."
            className="flex-1"
            disabled={isPending}
            defaultValue={state?.form?.message}
            autoComplete='off'
          />
          <SubmitButton />
        </form>
         <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
          <CornerDownLeft className="size-3" />
          Press Enter to send
        </p>
      </div>
    </div>
  );
}
