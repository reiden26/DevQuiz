'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { AuthForm } from '@/components/auth/AuthForm';

type Tab = 'login' | 'register';

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState<Tab>('login');
  const [verifyEmail, setVerifyEmail] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  const handleSuccess = () => {
    router.push('/');
    router.refresh();
  };

  const handleVerify = (email: string) => {
    router.push(`/auth/verify?email=${encodeURIComponent(email)}`);
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg">
              <Code2 className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Bienvenido a DevQuiz
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            {activeTab === 'login'
              ? 'Inicia sesión para continuar tu progreso'
              : 'Crea una cuenta para empezar a aprender'}
          </p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400"
          >
            Error de autenticación. Intenta nuevamente.
          </motion.div>
        )}

        {/* Tabs */}
        <div className="mb-8">
          <div className="relative flex rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800">
            <motion.div
              layoutId="activeTab"
              className="absolute inset-y-1 rounded-md bg-white shadow-sm dark:bg-zinc-700"
              style={{
                width: 'calc(50% - 4px)',
                left: activeTab === 'login' ? '4px' : '50%',
              }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
            <button
              onClick={() => setActiveTab('login')}
              className={`relative z-10 flex-1 py-2 text-sm font-medium transition-colors ${
                activeTab === 'login'
                  ? 'text-zinc-900 dark:text-white'
                  : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300'
              }`}
            >
              Iniciar sesión
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`relative z-10 flex-1 py-2 text-sm font-medium transition-colors ${
                activeTab === 'register'
                  ? 'text-zinc-900 dark:text-white'
                  : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300'
              }`}
            >
              Registrarse
            </button>
          </div>
        </div>

        {/* Form */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: activeTab === 'login' ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: activeTab === 'login' ? 20 : -20 }}
            transition={{ duration: 0.2 }}
          >
            <AuthForm
              mode={activeTab}
              onSuccess={handleSuccess}
              onVerify={handleVerify}
            />
          </motion.div>
        </AnimatePresence>

        {/* Terms */}
        <p className="mt-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
          Al continuar, aceptas nuestros{' '}
          <a href="#" className="text-primary-600 hover:underline dark:text-primary-400">
            Términos de servicio
          </a>{' '}
          y{' '}
          <a href="#" className="text-primary-600 hover:underline dark:text-primary-400">
            Política de privacidad
          </a>
        </p>
      </div>
    </div>
  );
}
