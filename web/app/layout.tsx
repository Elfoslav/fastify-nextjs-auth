import './globals.css';
import type { ReactNode } from 'react';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Fastify Auth Demo',
  description: 'Registration and login demo with Fastify and Next.js'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>
          <div className="container">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
