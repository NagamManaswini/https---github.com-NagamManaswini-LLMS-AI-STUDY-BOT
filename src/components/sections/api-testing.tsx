import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function ApiTesting() {
  const testImage1 = PlaceHolderImages.find((img) => img.id === 'api-test-1');
  const testImage2 = PlaceHolderImages.find((img) => img.id === 'api-test-2');

  return (
    <Card>
      <CardHeader>
        <CardTitle>API Endpoint Testing</CardTitle>
        <CardDescription>
          After deploying, it's time to test your API endpoints.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <p>
          You can use tools like Postman, Insomnia, or even a simple `curl`
          command to send requests to your new API and see how it responds.
          Here are some examples of what that might look like.
        </p>

        <div className="space-y-4">
          {testImage1 && (
            <div>
              <h3 className="font-semibold mb-2">
                Sending a POST Request to /chat
              </h3>
              <div className="overflow-hidden rounded-lg border shadow-sm">
                <Image
                  src={testImage1.imageUrl}
                  alt={testImage1.description}
                  width={800}
                  height={500}
                  className="w-full"
                  data-ai-hint={testImage1.imageHint}
                />
              </div>
            </div>
          )}

          {testImage2 && (
            <div>
              <h3 className="font-semibold mb-2">Receiving the JSON Response</h3>
              <div className="overflow-hidden rounded-lg border shadow-sm">
                <Image
                  src={testImage2.imageUrl}
                  alt={testImage2.description}
                  width={800}
                  height={500}
                  className="w-full"
                  data-ai-hint={testImage2.imageHint}
                />
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
