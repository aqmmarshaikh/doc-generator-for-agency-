import type { Metadata } from 'next';
import { Inter, Manrope, Poppins } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});
const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});
const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TechyBoy Agency Docs Generator | AMMAR SHAIKH',
  description: 'Premium internal agency document generation tool for TechyBoy — contracts, invoices, welcome messages, client portals, and thank you notes.',
  keywords: 'TechyBoy, agency documents, invoice generator, contract generator, AMMAR SHAIKH',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-font="inter">
      <body className={`${inter.variable} ${manrope.variable} ${poppins.variable}`}>
        <ThemeProvider>
          <div className="app-shell">
            <Sidebar />
            <div className="app-main">
              <Header />
              <main className="app-content">{children}</main>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
