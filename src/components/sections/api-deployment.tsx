import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function ApiDeployment() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>API Deployment</CardTitle>
        <CardDescription>
          Let's get your StudyBuddy bot live on the internet using Render.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p>
          Render.com is a platform that makes it easy to deploy web applications.
          Follow these steps to deploy your FastAPI application.
        </p>
        <ol className="list-decimal pl-6 space-y-3">
          <li>
            <strong>Sign up and Connect GitHub:</strong> Create an account on
            Render and connect it to your GitHub account where your code is
            hosted.
          </li>
          <li>
            <strong>Create a New Web Service:</strong> In the Render dashboard,
            click "New +" and select "Web Service". Choose your chatbot's GitHub
            repository.
          </li>
          <li>
            <strong>Configuration:</strong>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                <strong>Name:</strong> Give your service a unique name (e.g.,
                'studybuddy-ai-api').
              </li>
              <li>
                <strong>Root Directory:</strong> Leave as is if your code is in
                the root, otherwise specify the folder.
              </li>
              <li>
                <strong>Runtime:</strong> Select 'Python 3'.
              </li>
              <li>
                <strong>Build Command:</strong> Set this to{' '}
                <code className="font-code p-1 bg-muted rounded-sm">pip install -r requirements.txt</code>
                . (Make sure you have a `requirements.txt` file in your repo!).
              </li>
              <li>
                <strong>Start Command:</strong> Use{' '}
                <code className="font-code p-1 bg-muted rounded-sm">uvicorn main:app --host 0.0.0.0 --port $PORT</code>
                .
              </li>
            </ul>
          </li>
          <li>
            <strong>Add Environment Variables:</strong> Under the 'Environment'
            section, add your API keys and MongoDB URI. It's crucial to keep
            these secret. Add variables like `MONGO_URI` and `GROQ_API_KEY`.
          </li>
          <li>
            <strong>Deploy:</strong> Click "Create Web Service". Render will
            automatically build and deploy your application. Once done, you'll
            get a public URL for your API.
          </li>
        </ol>
      </CardContent>
    </Card>
  );
}
