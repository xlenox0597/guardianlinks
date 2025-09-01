'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { MapDisplay } from './map-display';
import {
  ShieldCheck,
  Users,
  Share2,
  Copy,
  Check,
} from 'lucide-react';
import type { Contact } from '@/lib/types';
import { EmergencyAlert } from './emergency-alert';

const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Jane Doe',
    avatarUrl: 'https://picsum.photos/id/1011/40/40',
    initials: 'JD',
  },
  {
    id: '2',
    name: 'John Smith',
    avatarUrl: 'https://picsum.photos/id/1012/40/40',
    initials: 'JS',
  },
  {
    id: '3',
    name: 'Peter Jones',
    avatarUrl: 'https://picsum.photos/id/1013/40/40',
    initials: 'PJ',
  },
  {
    id: '4',
    name: 'Mary Johnson',
    avatarUrl: 'https://picsum.photos/id/1014/40/40',
    initials: 'MJ',
  },
];

export function GuardianLinkDashboard() {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isSharing, setIsSharing] = useState(false);
  const [selectedContacts, setSelectedContacts] = useState<Set<string>>(new Set());
  const [sharingId, setSharingId] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if ('geolocation' in navigator) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          // Default to a location if permission is denied
          setUserLocation({ lat: 37.7749, lng: -122.4194 });
          toast({
            title: 'Location Access Denied',
            description: 'Showing a default location. Please enable location services for live tracking.',
            variant: 'destructive',
          });
        }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, [toast]);
  
  useEffect(() => {
    if (isSharing && !sharingId) {
      setSharingId(Math.random().toString(36).substring(2, 12));
    }
  }, [isSharing, sharingId]);

  const sharingLink = useMemo(() => {
    if (typeof window === 'undefined' || !isSharing || !sharingId) return '';
    return `${window.location.origin}/share/${sharingId}`;
  }, [isSharing, sharingId]);

  const handleContactToggle = (contactId: string) => {
    setSelectedContacts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(contactId)) {
        newSet.delete(contactId);
      } else {
        newSet.add(contactId);
      }
      return newSet;
    });
  };

  const handleCopyLink = () => {
    if (!sharingLink) return;
    navigator.clipboard.writeText(sharingLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid h-screen w-full grid-cols-1 lg:grid-cols-3 xl:grid-cols-4">
      <div className="lg:col-span-2 xl:col-span-3">
        <MapDisplay userLocation={userLocation} />
      </div>
      <div className="flex h-full flex-col bg-card lg:border-l">
        <div className="flex-shrink-0 p-4 pb-0">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">GuardianLink</h1>
          </div>
          <p className="mt-1 text-muted-foreground">Your personal safety companion.</p>
        </div>

        <div className="flex-grow overflow-y-auto p-4">
          <Card className="mb-4">
            <CardHeader className="flex-row items-center justify-between pb-4">
              <div className="flex items-center gap-3">
                <Share2 className="h-5 w-5" />
                <CardTitle className="text-lg">Location Sharing</CardTitle>
              </div>
              <Switch
                id="sharing-toggle"
                checked={isSharing}
                onCheckedChange={setIsSharing}
                aria-label="Toggle location sharing"
              />
            </CardHeader>
            {isSharing && (
              <CardContent>
                <Label htmlFor="sharing-link">Share this secure link:</Label>
                <div className="mt-2 flex gap-2">
                  <Input id="sharing-link" readOnly value={sharingLink} />
                  <Button size="icon" variant="outline" onClick={handleCopyLink} aria-label="Copy link">
                    {copied ? <Check className="text-green-500" /> : <Copy />}
                  </Button>
                </div>
              </CardContent>
            )}
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5" />
                <CardTitle className="text-lg">Trusted Contacts</CardTitle>
              </div>
              <CardDescription>
                Select who receives your location and alerts.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockContacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={contact.avatarUrl} alt={contact.name} data-ai-hint="person portrait" />
                        <AvatarFallback>{contact.initials}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{contact.name}</span>
                    </div>
                    <Checkbox
                      id={`contact-${contact.id}`}
                      checked={selectedContacts.has(contact.id)}
                      onCheckedChange={() => handleContactToggle(contact.id)}
                      aria-label={`Select ${contact.name}`}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <CardFooter className="p-4 pt-0">
          <EmergencyAlert />
        </CardFooter>
      </div>
    </div>
  );
}
