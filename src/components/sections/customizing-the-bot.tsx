import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CodeBlock } from '@/components/shared/code-block';

const codeString = `from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.messages import HumanMessage, AIMessage

# ... (previous setup code)

# Define a system prompt to guide the LLM
SYSTEM_PROMPT = """You are StudyBuddy AI, a helpful and patient tutor. 
Your goal is to help students understand concepts by explaining them clearly and providing examples. 
Be encouraging and always answer in a scholarly but accessible tone."""

# Update prompt to include system message and history
prompt = ChatPromptTemplate.from_messages([
    ("system", SYSTEM_PROMPT),
    MessagesPlaceholder(variable_name="chat_history"),
    ("human", "{user_message}"),
])

chain = prompt | llm

@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Receives a user message, retrieves chat history, and returns a context-aware response.
    """
    # For demonstration, we'll use a static history. In a real app,
    # this would come from your MongoDB database.
    chat_history = [
        HumanMessage(content="What is photosynthesis?"),
        AIMessage(content="Photosynthesis is the process used by plants, algae, and certain bacteria to convert light energy into chemical energy."),
    ]
    
    # Invoke the chain with history
    result = chain.invoke({
        "chat_history": chat_history,
        "user_message": request.message
    })

    # Save new messages to the database (logic not shown here)
    
    return ChatResponse(response=result.content)
`;

export function CustomizingTheBot() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customizing the Bot</CardTitle>
        <CardDescription>
          Let's give our chatbot a purpose and a memory.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p>
          To make our bot a true "StudyBuddy," we need to guide its behavior. We
          can do this with a <strong>system prompt</strong>. This is an
          instruction given to the LLM that defines its persona and task. We'll
          also modify our chain to handle message history, making conversations
          context-aware.
        </p>
        <CodeBlock>{codeString}</CodeBlock>
        <p>
          By adding a system prompt and message history, the chatbot can now
          maintain context and respond in character, providing much more useful
          and relevant answers for a student. The next step would be to
          dynamically load and save the `chat_history` from your MongoDB
          database for each user.
        </p>
      </CardContent>
    </Card>
  );
}
