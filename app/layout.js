import './globals.css';
import { Inter } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Providers } from '@/components/Providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'AI/ML Blog - Data Science, Machine Learning, and AI Tutorials',
  description: 'Professional blog covering Data Science, Machine Learning, Deep Learning, Generative AI, MLOps, and Python programming.',
  keywords: ['data science', 'machine learning', 'deep learning', 'AI', 'MLOps', 'Python'],
  authors: [{ name: 'AI/ML Blog' }],
  openGraph: {
    title: 'AI/ML Blog',
    description: 'Your comprehensive resource for AI and ML tutorials',
    url: 'https://aimlblog.com',
    siteName: 'AI/ML Blog',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI/ML Blog',
    description: 'Your comprehensive resource for AI and ML tutorials',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
