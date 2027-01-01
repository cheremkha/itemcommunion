'use client';

import { useEffect, useId, useState } from 'react';

export interface Option {
  value: string;
  label: string;
}

interface SearchSelectProps {
  label: string;
  placeholder: string;
  text: string;
  /** Адреса запиту для введеного тексту або null, якщо шукати ще рано */
  url: string | null;
  disabled?: boolean;
  onType: (text: string) => void;
  onSelect: (option: Option) => void;
}

interface Result {
  url: string;
  options: Option[];
  error: string;
}

export default function SearchSelect({
  label,
  placeholder,
  text,
  url,
  disabled,
  onType,
  onSelect,
}: SearchSelectProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (!open || !url) return;
    const controller = new AbortController();
    // Затримка, щоб не надсилати запит на кожну літеру
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(url, { signal: controller.signal });
        const json = await res.json();
        setResult({ url, options: json.options ?? [], error: json.error ?? '' });
      } catch {
        if (controller.signal.aborted) return;
        setResult({ url, options: [], error: 'Помилка з’єднання.' });
      }
      setActive(0);
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [open, url]);

  const current = result && result.url === url ? result : null;
  const options = current?.options ?? [];

  const choose = (option: Option) => {
    onSelect(option);
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, options.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault(); // Enter обирає пункт, а не відправляє замовлення
      if (options[active]) choose(options[active]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  let status = '';
  if (!current) status = 'Пошук...';
  else if (current.error) status = `${current.error} Можна ввести вручну.`;
  else if (options.length === 0) status = 'Нічого не знайдено';

  return (
    <div className="relative">
      <label htmlFor={id} className="block text-xs font-medium text-muted">
        {label}
      </label>
      <input
        id={id}
        type="text"
        role="combobox"
        aria-expanded={open && Boolean(url)}
        aria-controls={`${id}-list`}
        autoComplete="off"
        value={text}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => {
          onType(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={handleKeyDown}
        className="mt-1 w-full rounded-lg border border-border-soft bg-ivory px-3 py-2 text-sm text-graphite focus:border-gold focus:outline-none disabled:opacity-60"
      />

      {open && url && (
        <ul
          id={`${id}-list`}
          role="listbox"
          className="absolute z-20 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border border-border-soft bg-surface shadow-lg"
        >
          {status && <li className="px-3 py-2 text-xs text-muted">{status}</li>}
          {options.map((option, i) => (
            <li
              key={option.value}
              role="option"
              aria-selected={i === active}
              // preventDefault не дає полю втратити фокус до кліку
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(option)}
              className={`cursor-pointer px-3 py-2 text-sm text-graphite hover:bg-ivory ${
                i === active ? 'bg-ivory' : ''
              }`}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
