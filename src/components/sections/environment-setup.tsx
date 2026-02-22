import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CodeBlock } from '@/components/shared/code-block';

const codeString = `pip install fastapi uvicorn python-dotenv langchain pymongo langchain-groq`;

export function EnvironmentSetup() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Environment Setup</CardTitle>
        <CardDescription>
          Let's get your local development environment ready.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p>
          First, you need to install the necessary Python packages. These
          include a web framework, a server, and the libraries for our AI and
          database functionalities. Open your terminal and run the following
          command:
        </p>
        <CodeBlock>{codeString}</CodeBlock>
        <p>This command installs:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>FastAPI:</strong> A modern, fast web framework for building
            APIs.
          </li>
          <li>
            <strong>Uvicorn:</strong> An ASGI server to run our FastAPI
            application.
          </li>
          <li>
            <strong>python-dotenv:</strong> To manage environment variables for
            API keys.
          </li>
          <li>
            <strong>LangChain:</strong> A framework for developing applications
            powered by language models.
          </li>
          <li>
            <strong>pymongo:</strong> The official Python driver for MongoDB.
          </li>
          <li>
            <strong>langchain-groq:</strong> The LangChain integration for the
            Groq LLM service (as an example).
          </li>
        </ul>
        <p>
          You will also need to create a `.env` file in your project root to
          store your API keys.
        </p>
      </CardContent>
    </Card>
  );
}
