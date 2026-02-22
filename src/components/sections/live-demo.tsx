import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ChatInterface } from '../shared/chat-interface';

export function LiveDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Demo</CardTitle>
        <CardDescription>
          Try out a version of the StudyBuddy AI right here.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChatInterface />
      </CardContent>
    </Card>
  );
}
