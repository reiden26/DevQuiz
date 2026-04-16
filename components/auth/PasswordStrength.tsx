import { cn } from '@/lib/utils';

interface PasswordStrengthProps {
  password: string;
}

type StrengthLevel = 0 | 1 | 2 | 3 | 4;

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const getStrength = (pwd: string): StrengthLevel => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    return score as StrengthLevel;
  };

  const strength = getStrength(password);

  const strengthConfig = {
    0: { label: '', color: 'bg-zinc-200', text: '' },
    1: { label: 'Débil', color: 'bg-red-500', text: 'text-red-500' },
    2: { label: 'Regular', color: 'bg-orange-500', text: 'text-orange-500' },
    3: { label: 'Buena', color: 'bg-yellow-500', text: 'text-yellow-500' },
    4: { label: 'Fuerte', color: 'bg-green-500', text: 'text-green-500' },
  };

  const config = strengthConfig[strength];

  if (!password) {
    return (
      <div className="mt-2 space-y-1">
        <div className="flex gap-1">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-1 flex-1 rounded-full bg-zinc-200 dark:bg-zinc-700"
            />
          ))}
        </div>
        <p className="text-xs text-zinc-500">
          Mínimo 8 caracteres, mayúscula, número y carácter especial
        </p>
      </div>
    );
  }

  return (
    <div className="mt-2 space-y-1">
      <div className="flex gap-1">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className={cn(
              'h-1 flex-1 rounded-full transition-all duration-300',
              i < strength ? config.color : 'bg-zinc-200 dark:bg-zinc-700'
            )}
          />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <p className={cn('text-xs font-medium', config.text)}>
          {config.label}
        </p>
        <p className="text-xs text-zinc-500">
          {password.length}/8 caracteres
          {!/[A-Z]/.test(password) && ' · Falta mayúscula'}
          {!/[0-9]/.test(password) && ' · Falta número'}
          {!/[^A-Za-z0-9]/.test(password) && ' · Falta especial'}
        </p>
      </div>
    </div>
  );
}
