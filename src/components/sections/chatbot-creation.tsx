import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CodeBlock } from '@/components/shared/code-block';

const codeString = `import os
from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv
from langchain_core.prompts import ChatPromptTemplate
from langchain_groq import ChatGroq

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(
    title="StudyBuddy AI API",
    description="An API for a study-focused chatbot."
)

# Pydantic models for request and response
class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

# Initialize the ChatGroq LLM
llm = ChatGroq(
    model="llama3-8b-8192",
    api_key=os.getenv("GROQ_API_KEY")
)

# Define a simple prompt template
prompt = ChatPromptTemplate.from_messages([
    ("human", "{user_message}")
])

# Create the LLM chain
chain = prompt | llm

@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Receives a user message and returns the chatbot's response.
    """
    result = chain.invoke({"user_message": request.message})
    return ChatResponse(response=result.content)

@app.get("/")
def read_root():
    return {"message": "Welcome to the StudyBuddy AI API"}
`;

export function ChatbotCreation() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Basic Chatbot Creation</CardTitle>
        <CardDescription>
          Now, let's write the code for a basic chatbot API.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p>
          We will use FastAPI to create a web server with a single API endpoint
          that accepts a user's message. This endpoint will then pass the
          message to a Large Language Model (LLM) using LangChain and return
          the model's response.
        </p>
        <p>
          Create a file named `main.py` and add the following code. This sets up
          the core logic of our application.
        </p>
        <CodeBlock>{codeString}</CodeBlock>
      </CardContent>
    </Card>
  );
}
