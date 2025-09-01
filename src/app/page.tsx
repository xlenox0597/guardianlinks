import { GuardianLinkDashboard } from "@/components/guardian-link-dashboard";
import { MapApiProvider } from "@/components/map-api-provider";

export default function Home() {
  return (
    <MapApiProvider>
      <main className="min-h-screen bg-background text-foreground">
        <GuardianLinkDashboard />
      </main>
    </MapApiProvider>
  );
}
