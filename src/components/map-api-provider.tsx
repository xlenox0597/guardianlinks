'use client';

import { APIProvider } from '@vis.gl/react-google-maps';
import type { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { AlertTriangle } from 'lucide-react';

export function MapApiProvider({ children }: { children: ReactNode }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background p-4">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="text-destructive" />
              Configuration Needed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              To display the map, you need to provide a Google Maps API key.
            </p>
            <p>
              Please create a file named{' '}
              <code className="rounded bg-muted px-1 py-0.5 font-mono text-sm">
                .env.local
              </code>{' '}
              in the root of your project and add the following line:
            </p>
            <pre className="mt-2 rounded-md bg-muted p-4 text-sm">
              <code>NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here</code>
            </pre>
            <p className="mt-4 text-sm text-muted-foreground">
              Make sure you have the &quot;Maps JavaScript API&quot; enabled for your key and that billing is enabled for your Google Cloud project. If you see an &quot;Oops! Something went wrong&quot; message on the map, check the developer console for specific errors like `BillingNotEnabledMapError`.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <APIProvider apiKey={apiKey}>{children}</APIProvider>;
}
