import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

// Using Inter font - modern and highly readable
const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: '3DIMLI - Digital Commerce Platform',
  description: 'Sell 3D Models, E-books, and digital products effortlessly. Manage your store, deliver products seamlessly, and reach a global audience.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
