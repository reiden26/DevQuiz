'use client';

import { useState, useRef, useEffect, KeyboardEvent, ClipboardEvent } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  isValid?: boolean;
  isInvalid?: boolean;
  disabled?: boolean;
}

export function OtpInput({
  length = 6,
  value,
  onChange,
  isValid,
  isInvalid,
  disabled,
}: OtpInputProps) {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Update focused index when value changes externally
  useEffect(() => {
    if (value.length < length) {
      setFocusedIndex(value.length);
    }
  }, [value, length]);

  // Focus the appropriate input
  useEffect(() => {
    inputRefs.current[focusedIndex]?.focus();
  }, [focusedIndex]);

  const handleChange = (index: number, digit: string) => {
    if (!/^\d*$/.test(digit)) return;

    const newValue = value.split('');
    newValue[index] = digit;
    const newValueStr = newValue.join('').slice(0, length);
    onChange(newValueStr);

    if (digit && index < length - 1) {
      setFocusedIndex(index + 1);
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      if (value[index]) {
        // Clear current digit
        const newValue = value.split('');
        newValue[index] = '';
        onChange(newValue.join('').slice(0, length));
      } else if (index > 0) {
        // Move back and clear previous
        setFocusedIndex(index - 1);
        const newValue = value.split('');
        newValue[index - 1] = '';
        onChange(newValue.join('').slice(0, length));
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      setFocusedIndex(index - 1);
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      setFocusedIndex(index + 1);
    } else if (e.key === 'Enter' && value.length === length) {
      // Allow parent to handle submit
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    onChange(pastedData);
    setFocusedIndex(Math.min(pastedData.length, length - 1));
  };

  return (
    <motion.div
      animate={isInvalid ? { x: [-10, 10, -10, 10, 0] } : {}}
      transition={{ duration: 0.4 }}
      className="flex gap-2 justify-center"
    >
      {Array.from({ length }, (_, index) => {
        const digit = value[index] || '';
        const isFilled = !!digit;
        const isFocused = focusedIndex === index;

        return (
          <div key={index} className="relative">
            <input
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              disabled={disabled}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              onFocus={() => setFocusedIndex(index)}
              className={cn(
                'h-14 w-12 rounded-lg border-2 bg-white text-center text-2xl font-semibold text-zinc-900 transition-all focus:outline-none dark:bg-zinc-800 dark:text-white',
                isFocused && 'border-primary-500 ring-2 ring-primary-500/20',
                isFilled && !isInvalid && !isValid && 'border-zinc-400 dark:border-zinc-500',
                isInvalid && 'border-red-500 bg-red-50 dark:bg-red-900/20',
                isValid && 'border-green-500 bg-green-50 dark:bg-green-900/20',
                disabled && 'cursor-not-allowed opacity-50',
                !isFocused && !isFilled && !isInvalid && !isValid && 'border-zinc-300 dark:border-zinc-600'
              )}
            />
            {isValid && isFilled && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-green-500"
              >
                <Check className="h-3 w-3 text-white" />
              </motion.div>
            )}
          </div>
        );
      })}
    </motion.div>
  );
}
