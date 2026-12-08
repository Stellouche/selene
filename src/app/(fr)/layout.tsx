import { Document } from '../document';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document language="fr">{children}</Document>;
}
