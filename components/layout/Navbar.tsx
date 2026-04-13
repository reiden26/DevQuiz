'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Code2, Trophy, User, LogIn, LogOut } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Button } from '@/components/ui/Button';
import { useSupabaseAuth } from '@/hooks/useSupabase';
import { cn, getInitials } from '@/lib/utils';
import { motion } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'Inicio', icon: Code2 },
  { href: '/leaderboard', label: 'Ranking', icon: Trophy },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, isLoading, signInWithGitHub, signOut } = useSupabaseAuth();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80"
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700">
            <Code2 className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-zinc-900 dark:text-white">
            Dev
            <span className="text-primary-600 dark:text-primary-400">Quiz</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200'
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          {isLoading ? (
            <div className="h-9 w-9 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
          ) : user ? (
            <div className="flex items-center gap-3">
              <Link href="/profile">
                <Button variant="ghost" size="sm" className="hidden sm:flex">
                  <User className="mr-2 h-4 w-4" />
                  Perfil
                </Button>
              </Link>
              <button
                onClick={signOut}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700"
                title="Cerrar sesión"
              >
                {user.user_metadata.avatar_url ? (
                  <img
                    src={user.user_metadata.avatar_url}
                    alt={user.user_metadata.name || 'Avatar'}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-medium text-primary-700 dark:bg-primary-900 dark:text-primary-300">
                    {getInitials(user.user_metadata.name || user.email || 'U')}
                  </div>
                )}
              </button>
            </div>
          ) : (
            <Button
              onClick={signInWithGitHub}
              variant="outline"
              size="sm"
              className="hidden sm:flex"
            >
              <LogIn className="mr-2 h-4 w-4" />
              Entrar con GitHub
            </Button>
          )}
        </div>
      </nav>
    </motion.header>
  );
}
