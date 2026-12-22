import './globals.css';
import { Shell } from '../components/ui';
export const metadata = { title: 'GreenBasket', description: 'Smart grocery marketplace' };
export default function Layout({ children }) { return <html lang="en"><body><Shell>{children}</Shell></body></html>; }
