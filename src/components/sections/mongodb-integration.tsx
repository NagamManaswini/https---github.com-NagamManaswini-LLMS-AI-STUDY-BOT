import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CodeBlock } from '@/components/shared/code-block';

const codeString = `import os
from pymongo import MongoClient
from datetime import datetime

# Connect to MongoDB
# Make sure to set your MONGO_URI in your .env file
MONGO_URI = os.getenv("MONGO_URI")
client = MongoClient(MONGO_URI)
db = client.studybuddy_db
message_collection = db.messages

def save_message(session_id: str, role: str, content: str):
    """Saves a message to the database."""
    message_collection.insert_one({
        "session_id": session_id,
        "role": role,
        "content": content,
        "timestamp": datetime.utcnow()
    })

def get_messages(session_id: str, limit: int = 10):
    """Retrieves the last N messages for a session."""
    messages = message_collection.find(
        {"session_id": session_id}
    ).sort("timestamp", -1).limit(limit)
    
    # Return messages in chronological order
    return list(messages)[::-1]

# Example usage:
# session_id = "user123"
# save_message(session_id, "human", "Hello, bot!")
# save_message(session_id, "ai", "Hello, human!")
# history = get_messages(session_id)
# print(history)
`;

export function MongoDBIntegration() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>MongoDB Integration</CardTitle>
        <CardDescription>
          Let's give our chatbot a memory by storing conversations.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p>
          To make our chatbot context-aware, we need to store the history of
          conversations. We'll use MongoDB for this. You can use a local
          MongoDB instance or a free cluster from MongoDB Atlas.
        </p>
        <p>
          Here's how you can use `pymongo` to connect to your database and
          create functions to save and retrieve messages. You would integrate
          these functions into your FastAPI endpoint.
        </p>
        <CodeBlock>{codeString}</CodeBlock>
        <p>
          With these functions, your chatbot can now remember previous parts of
          the conversation, allowing for follow-up questions and more natural
          interaction. Each conversation can be tracked with a unique{' '}
          `session_id`.
        </p>
      </CardContent>
    </Card>
  );
}
