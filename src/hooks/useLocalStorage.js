
import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  // Carrega do localStorage ou usa valor inicial
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialValue;
  });

  // Salva sempre que o valor mudar
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}