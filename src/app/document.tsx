import type { Metadata } from 'next';
import { translations, type Language } from '@/content/translations';
import './globals.css';

export function Document({ language, children }: { language: Language; children: React.ReactNode }) {
  return <html lang={language}><body>{children}</body></html>;
}

export function pageMetadata(language: Language): Metadata {
  const { title, description } = translations[language];
  return { title, description };
}
