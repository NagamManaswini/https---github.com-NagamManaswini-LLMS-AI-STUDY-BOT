'use server';

import { studentChatInteraction } from '@/ai/flows/student-chat-interaction';
import { z } from 'zod';

const chatSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty'),
});

export interface ChatState {
  form: {
    message: string;
  };
  response?: string;
  error?: string;
}

export async function getChatResponse(
  prevState: ChatState,
  formData: FormData
): Promise<ChatState> {
  const validatedFields = chatSchema.safeParse({
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      ...prevState,
      error: validatedFields.error.flatten().fieldErrors.message?.join(', '),
    };
  }
  
  const message = validatedFields.data.message;

  try {
    const output = await studentChatInteraction({ question: message });
    return {
      form: {
        message: '',
      },
      response: output.answer,
    };
  } catch (error) {
    console.error(error);
    return {
      form: {
        message: message
      },
      error: 'Failed to get a response from the AI. Please try again.',
    };
  }
}
