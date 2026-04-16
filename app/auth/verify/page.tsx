'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Mail, Loader2, RefreshCw, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase/client';
import { OtpInput } from '@/components/auth/OtpInput';
import { getAuthErrorMessage } from '@/lib/validations/auth';

export default function VerifyPage() {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const [isInvalid, setIsInvalid] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';

  useEffect(() => {
    if (!email) {
      router.push('/auth');
      return;
    }
  }, [email, router]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  useEffect(() => {
    // Auto-submit when code is complete
    if (code.length === 6) {
      handleVerify();
    }
  }, [code]);

  const handleVerify = async () => {
    if (code.length !== 6) return;

    setIsLoading(true);
    setError(null);
    setIsInvalid(false);

    try {
      const { error: verifyError } = await supabase.auth.verifyOtp({
        email,
        token: code,
        type: 'email',
      });

      if (verifyError) {
        setIsInvalid(true);
        setError(getAuthErrorMessage(verifyError.message));
        setIsLoading(false);
        return;
      }

      setIsValid(true);
      setTimeout(() => {
        router.push('/');
        router.refresh();
      }, 1000);
    } catch (err) {
      setIsInvalid(true);
      setError('Error al verificar el código. Intenta nuevamente.');
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;

    setIsResending(true);
    setError(null);

    try {
      const { error: resendError } = await supabase.auth.resend({
        type: 'signup',
        email,
      });

      if (resendError) {
        setError(getAuthErrorMessage(resendError.message));
      } else {
        setCountdown(60);
      }
    } catch (err) {
      setError('Error al reenviar el código. Intenta nuevamente.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Back button */}
        <Link
          href="/auth"
          className="mb-6 inline-flex items-center text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          Volver
        </Link>

        {/* Icon */}
        <div className="mb-6 text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-100 dark:bg-primary-900/30">
              <Mail className="h-8 w-8 text-primary-600 dark:text-primary-400" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Verifica tu email
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Hemos enviado un código de 6 dígitos a{' '}
            <span className="font-medium text-zinc-900 dark:text-white">{email}</span>
          </p>
        </div>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 rounded-lg bg-red-50 p-3 text-center text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400"
          >
            {error}
          </motion.div>
        )}

        {/* Success */}
        {isValid && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 rounded-lg bg-green-50 p-3 text-center text-sm text-green-600 dark:bg-green-900/20 dark:text-green-400"
          >
            ¡Email verificado correctamente! Redirigiendo...
          </motion.div>
        )}

        {/* OTP Input */}
        <div className="mb-6">
          <OtpInput
            length={6}
            value={code}
            onChange={(value) => {
              setCode(value);
              setIsInvalid(false);
              setError(null);
            }}
            isValid={isValid}
            isInvalid={isInvalid}
            disabled={isLoading || isValid}
          />
        </div>

        {/* Verify button */}
        <button
          onClick={handleVerify}
          disabled={code.length !== 6 || isLoading || isValid}
          className="mb-6 flex w-full items-center justify-center rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Verificando...
            </>
          ) : (
            'Verificar código'
          )}
        </button>

        {/* Resend */}
        <div className="text-center">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            ¿No recibiste el código?{' '}
            <button
              onClick={handleResend}
              disabled={countdown > 0 || isResending}
              className="inline-flex items-center font-medium text-primary-600 hover:text-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:text-primary-400"
            >
              {isResending ? (
                <>
                  <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                  Reenviando...
                </>
              ) : countdown > 0 ? (
                `Reenviar en ${countdown}s`
              ) : (
                <>
                  <RefreshCw className="mr-1 h-3 w-3" />
                  Reenviar código
                </>
              )}
            </button>
          </p>
        </div>

        {/* Help */}
        <p className="mt-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
          ¿Problemas con el código? Revisa tu carpeta de spam o{' '}
          <Link
            href="/auth"
            className="text-primary-600 hover:underline dark:text-primary-400"
          >
            intenta con otro email
          </Link>
        </p>
      </div>
    </div>
  );
}
