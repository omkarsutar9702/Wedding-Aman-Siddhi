export type Language = 'en' | 'mr';

export type ThemeMode = 'light' | 'dark';

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'error';
}
