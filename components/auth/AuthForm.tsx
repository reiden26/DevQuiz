'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase/client';
import {
  loginSchema,
  registerSchema,
  type LoginInput,
  type RegisterInput,
  getAuthErrorMessage,
} from '@/lib/validations/auth';
import { cn } from '@/lib/utils';
import { OAuthButtons } from './OAuthButtons';
import { PasswordStrength } from './PasswordStrength';

interface AuthFormProps {
  mode: 'login' | 'register';
  onSuccess?: () => void;
  onVerify?: (email: string) => void;
}

export function AuthForm({ mode, onSuccess, onVerify }: AuthFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isLogin = mode === 'login';
  const schema = isLogin ? loginSchema : registerSchema;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<LoginInput | RegisterInput>({
    resolver: zodResolver(schema),
  });

  const password = watch('password') || '';

  const onSubmit = async (data: LoginInput | RegisterInput) => {
    setIsLoading(true);
    setError(null);

    try {
      if (isLogin) {
        const loginData = data as LoginInput;
        console.log('Intentando login con:', loginData.email);

        const { error: signInError, data: signInData } =
          await supabase.auth.signInWithPassword({
            email: loginData.email,
            password: loginData.password,
          });

        console.log('Login response:', { error: signInError, data: signInData });

        if (signInError) {
          if (signInError.message.includes('Email not confirmed')) {
            onVerify?.(loginData.email);
            return;
          }
          setError(getAuthErrorMessage(signInError.message));
          return;
        }

        onSuccess?.();
      } else {
        const registerData = data as RegisterInput;
        console.log('Intentando registro con:', registerData.email);

        const { error: signUpError, data: signUpData } = await supabase.auth.signUp({
          email: registerData.email,
          password: registerData.password,
          options: {
            data: {
              full_name: registerData.full_name,
            },
            // Descomenta esto si quieres saltar la verificación de email en desarrollo
            // emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });

        console.log('Registro response:', { error: signUpError, data: signUpData });

        if (signUpError) {
          console.error('SignUp error:', signUpError);
          setError(getAuthErrorMessage(signUpError.message));
          return;
        }

        // Email confirmation sent
        if (signUpData.user && !signUpData.session) {
          console.log('Email confirmation required');
          onVerify?.(registerData.email);
          return;
        }

        onSuccess?.();
      }
    } catch (err) {
      console.error('Catch error:', err);
      setError('Ha ocurrido un error inesperado. Intenta nuevamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async () => {
    const email = watch('email');
    if (!email) {
      setError('Ingresa tu email primero');
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      });

      if (error) {
        setError(getAuthErrorMessage(error.message));
      } else {
        alert('Se ha enviado un email para restablecer tu contraseña');
      }
    } catch {
      setError('Error al enviar el email');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md space-y-6">
      <OAuthButtons />

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400"
        >
          {error}
        </motion.div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {!isLogin && (
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Nombre completo
            </label>
            <input
              {...register('full_name')}
              type="text"
              placeholder="Tu nombre"
              disabled={isLoading}
              className={cn(
                'mt-1 block w-full rounded-lg border px-3 py-2 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-800 dark:text-white',
                errors.full_name
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-zinc-300 dark:border-zinc-600'
              )}
            />
            {errors.full_name && (
              <p className="mt-1 text-xs text-red-500">{errors.full_name.message}</p>
            )}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Email
          </label>
          <input
            {...register('email')}
            type="email"
            placeholder="tu@email.com"
            disabled={isLoading}
            className={cn(
              'mt-1 block w-full rounded-lg border px-3 py-2 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-800 dark:text-white',
              errors.email
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                : 'border-zinc-300 dark:border-zinc-600'
            )}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Contraseña
          </label>
          <div className="relative">
            <input
              {...register('password')}
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              disabled={isLoading}
              className={cn(
                'mt-1 block w-full rounded-lg border px-3 py-2 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-800 dark:text-white',
                errors.password
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-zinc-300 dark:border-zinc-600'
              )}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {!isLogin && <PasswordStrength password={password} />}
          {errors.password && (
            <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
          )}
        </div>

        {!isLogin && (
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Confirmar contraseña
            </label>
            <input
              {...register('confirmPassword')}
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              disabled={isLoading}
              className={cn(
                'mt-1 block w-full rounded-lg border px-3 py-2 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-800 dark:text-white',
                errors.confirmPassword
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-zinc-300 dark:border-zinc-600'
              )}
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-500">{errors.confirmPassword.message}</p>
            )}
          </div>
        )}

        {isLogin && (
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                {...register('rememberMe')}
                type="checkbox"
                className="h-4 w-4 rounded border-zinc-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="ml-2 text-sm text-zinc-600 dark:text-zinc-400">
                Recordarme
              </span>
            </label>
            <button
              type="button"
              onClick={handleResetPassword}
              disabled={isLoading}
              className="text-sm text-primary-600 hover:text-primary-500 dark:text-primary-400"
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {isLogin ? 'Iniciando sesión...' : 'Creando cuenta...'}
            </>
          ) : isLogin ? (
            'Iniciar sesión'
          ) : (
            'Crear cuenta'
          )}
        </button>
      </form>
    </div>
  );
}
