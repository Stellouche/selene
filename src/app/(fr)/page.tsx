import { Home } from '../Home';
import { pageMetadata } from '../document';

export const metadata = pageMetadata('fr');

export default function Page() {
  return <Home language="fr" />;
}
