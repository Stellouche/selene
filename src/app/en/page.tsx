import { Home } from '../Home';
import { pageMetadata } from '../document';

export const metadata = pageMetadata('en');

export default function Page() {
  return <Home language="en" />;
}
