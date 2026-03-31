import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata = {
  title: 'Remedy Flow - Exterior Home Remodeling Experts',
  description: 'Transform your home\'s exterior with expert roofing, siding, windows, decks, and more. Serving Austin, TX and surrounding areas.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

