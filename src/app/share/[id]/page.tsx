import { MapApiProvider } from "@/components/map-api-provider";
import { MapDisplay } from "@/components/map-display";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";

export default function SharePage({ params }: { params: { id: string } }) {
  // In a real application, you would fetch the live location associated with params.id
  // from a real-time database like Firebase Firestore.
  // For this demo, we'll show a static location.
  const sharedLocation = { lat: 37.7749, lng: -122.4194 }; // Default: San Francisco

  return (
    <MapApiProvider>
      <div className="relative h-screen w-full">
        <MapDisplay userLocation={sharedLocation} />
        <div className="absolute top-4 left-4 z-10">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <ShieldAlert className="h-6 w-6 text-primary" />
                Live Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Viewing a shared location from GuardianLink.
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Share ID: {params.id}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </MapApiProvider>
  );
}
