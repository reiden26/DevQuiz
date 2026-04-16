import { z } from 'zod';

export const registerSchema = z
  .object({
    full_name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
    email: z.string().email('Email inválido'),
    password: z
      .string()
      .min(8, 'Mínimo 8 caracteres')
      .regex(/[A-Z]/, 'Debe incluir al menos una mayúscula')
      .regex(/[0-9]/, 'Debe incluir al menos un número'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword'],
  });

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'La contraseña es requerida'),
  rememberMe: z.boolean().optional(),
});

export const otpSchema = z.object({
  code: z.string().length(6, 'El código debe tener 6 dígitos'),
});

export const resetPasswordSchema = z.object({
  email: z.string().email('Email inválido'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type OtpInput = z.infer<typeof otpSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

export const AUTH_ERRORS: Record<string, string> = {
  'Invalid login credentials': 'Email o contraseña incorrectos',
  'Email not confirmed': 'Debes verificar tu email antes de iniciar sesión',
  'User already registered': 'Este email ya está registrado',
  'Password should be at least 6 characters': 'La contraseña debe tener mínimo 8 caracteres',
  'Email rate limit exceeded': 'Demasiados intentos. Espera unos minutos',
  'Invalid OTP': 'Código incorrecto o expirado',
  'Token has expired or is invalid': 'El código ha expirado. Solicita uno nuevo',
  'Auth session missing!': 'Sesión no encontrada. Intenta nuevamente',
  'Invalid user': 'Usuario inválido',
  'User not found': 'Usuario no encontrado',
};

export function getAuthErrorMessage(error: string): string {
  return AUTH_ERRORS[error] || 'Ha ocurrido un error. Intenta nuevamente.';
}
