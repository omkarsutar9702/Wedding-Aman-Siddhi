export type Language = 'en' | 'mr';

export type ThemeMode = 'light' | 'dark';

export type AttendingStatus = 'yes' | 'no';

export type EventChoice = 'haldi' | 'wedding' | 'both';

export interface RsvpEntry {
  id: string;
  name: string;
  contact: string;
  attending: AttendingStatus;
  events: EventChoice;
  guestsCount: number;
  notes: string;
  submittedAt: string;
}

export interface GuestWish {
  id: string;
  name: string;
  relation: string;
  message: string;
  createdAt: string;
}

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'error';
}
