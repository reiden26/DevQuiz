'use client';

import Link from 'next/link';
import { Code2, Github, Twitter, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700">
                <Code2 className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-zinc-900 dark:text-white">
                Dev
                <span className="text-primary-600 dark:text-primary-400">Quiz</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-zinc-600 dark:text-zinc-400">
              Pon a prueba tus habilidades de programación con quizzes técnicos
              interactivos. Aprende, compite y mejora tus skills.
            </p>
            <div className="mt-4 flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
              Producto
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                >
                  Quizzes
                </Link>
              </li>
              <li>
                <Link
                  href="/leaderboard"
                  className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                >
                  Ranking
                </Link>
              </li>
              <li>
                <Link
                  href="/profile"
                  className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                >
                  Perfil
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
              Tecnologías
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <span className="text-sm text-zinc-600 dark:text-zinc-400">JavaScript</span>
              </li>
              <li>
                <span className="text-sm text-zinc-600 dark:text-zinc-400">Python</span>
              </li>
              <li>
                <span className="text-sm text-zinc-600 dark:text-zinc-400">SQL</span>
              </li>
              <li>
                <span className="text-sm text-zinc-600 dark:text-zinc-400">Git</span>
              </li>
              <li>
                <span className="text-sm text-zinc-600 dark:text-zinc-400">Docker</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-zinc-200 pt-8 dark:border-zinc-800">
          <p className="flex items-center justify-center gap-1 text-sm text-zinc-600 dark:text-zinc-400">
            Hecho con <Heart className="h-4 w-4 fill-danger-500 text-danger-500" /> para
            developers
          </p>
        </div>
      </div>
    </footer>
  );
}
