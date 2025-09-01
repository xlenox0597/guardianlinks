'use client';

import { useEffect } from 'react';
import { useFormState } from 'react-dom';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { triggerEmergencyAlert } from '@/app/actions';
import { Siren } from 'lucide-react';

const initialState = {
  message: '',
  type: '',
};

export function EmergencyAlert() {
  const [state, formAction] = useFormState(triggerEmergencyAlert, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.message) {
      toast({
        title: state.type === 'success' ? 'Emergency Analysis' : 'Error',
        description: state.message,
        variant: state.type === 'error' ? 'destructive' : 'default',
        duration: 9000,
      });
    }
  }, [state, toast]);

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          className="w-full text-lg font-bold"
          style={{
            backgroundColor: 'hsl(var(--accent))',
            color: 'hsl(var(--accent-foreground))',
          }}
        >
          <Siren className="mr-2 h-5 w-5" />
          EMERGENCY ALERT
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This will immediately send an alert with your current location to your
            selected trusted contacts. A GenAI analysis will be performed to
            verify the emergency.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <form action={formAction} className="w-full sm:w-auto">
             <AlertDialogAction asChild>
                <button type="submit" className="w-full">
                Yes, Send Alert
                </button>
            </AlertDialogAction>
          </form>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
