import { useState, useCallback } from 'react';
import type { CakeConfig } from '@/types';

const newConfig = (): CakeConfig => ({
  id:            Math.random().toString(36).slice(2),
  size:          'small',
  flavor:        'vanilla',
  frosting:      'buttercream',
  toppings:      [],
  message:       'none',
  customMessage: '',
  notes:         '',
});

export function useBuilder() {
  const [config, setConfig] = useState<CakeConfig>(newConfig);

  const update = useCallback(
    <K extends keyof CakeConfig>(key: K, value: CakeConfig[K]) =>
      setConfig((prev) => ({ ...prev, [key]: value })),
    [],
  );

  const toggleTopping = useCallback((id: string) => {
    setConfig((prev) => ({
      ...prev,
      toppings: prev.toppings.includes(id)
        ? prev.toppings.filter((t) => t !== id)
        : [...prev.toppings, id],
    }));
  }, []);

  const reset = useCallback(() => setConfig(newConfig()), []);

  return { config, update, toggleTopping, reset };
}
