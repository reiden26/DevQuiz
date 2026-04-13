import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'DevQuiz - Pon a prueba tus skills de developer',
  description:
    'Plataforma interactiva de quizzes técnicos para developers. JavaScript, Python, SQL, Git, Docker y Algoritmos.',
  keywords: [
    'quiz',
    'developer',
    'javascript',
    'python',
    'sql',
    'git',
    'docker',
    'algorithms',
  ],
  authors: [{ name: 'DevQuiz' }],
  openGraph: {
    title: 'DevQuiz - Pon a prueba tus skills',
    description: 'Quizzes técnicos interactivos para developers',
    type: 'website',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'DevQuiz - Plataforma de quizzes técnicos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DevQuiz - Pon a prueba tus skills',
    description: 'Quizzes técnicos interactivos para developers',
    images: ['/og-image.svg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
