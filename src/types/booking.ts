export interface VoiceBookingPrefill {
  bookingRef: string;
  patientName: string;
  phone: string;
  service: string;
  branch: string;
  preferredTime: string;
  preferredDate?: string;
  email?: string;
  notes?: string;
  receivedAt?: number;
  errorMessage?: string;
  missingFields?: string[];
}
