'use server';

import { analyzeEmergency } from '@/ai/flows/emergency-alert-gen-ai';
import { z } from 'zod';

const emergencySchema = z.object({});

export async function triggerEmergencyAlert(
  prevState: any,
  formData: FormData
) {
  try {
    const result = await analyzeEmergency({
      // These values are mocked for demonstration purposes.
      // In a real application, this data would come from the user's device.
      sensorData: 'Accelerometer: high-g event detected (sudden stop). Gyroscope: rapid, erratic movement. Microphone: loud noise detected.',
      communicationPatterns: 'No outgoing calls or texts in the last 2 hours. Multiple missed calls from "Mom" and "Dad".',
      userReport: 'User has not provided a report.',
    });
    
    return {
      message: result.reason,
      isGenuine: result.isGenuineEmergency,
      type: 'success',
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to analyze emergency. Please contact support.',
      type: 'error',
    };
  }
}
