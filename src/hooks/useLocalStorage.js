import { useState, useEffect } from 'react';

// Hook personalizado para manejar localStorage
export const useLocalStorage = (key, initialValue) => {
  // Obtener el valor inicial desde localStorage o usar el valor por defecto
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error al cargar ${key} desde localStorage:`, error);
      return initialValue;
    }
  });

  // Guardar en localStorage cada vez que cambie el valor
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error al guardar ${key} en localStorage:`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
};
