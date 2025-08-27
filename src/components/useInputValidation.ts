import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";

const useInputValidation = (
  initialValue: string,
  maxDigito: number,
  onMaxLength?: () => void
) => {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);

  const validate = useCallback(
    (val: string, triggerMaxLength = true) => {
      // Si el valor excede el máximo, lo truncamos
      if (val.length > maxDigito) {
        val = val.substring(0, maxDigito);
      }

      setValue(val);

      if (val && !/^\d*$/.test(val)) {
        setError("Solo se permiten números");
        toast.error("Solo se permiten números");
      } else {
        setError(null);
        // Si alcanzó el máximo de caracteres y triggerMaxLength es true, notificar
        if (val.length === maxDigito && onMaxLength && triggerMaxLength) {
          onMaxLength();
        }
      }
    },
    [maxDigito, onMaxLength]
  );

  const clear = useCallback(() => {
    setValue("");
    setError(null);
  }, []);

  const reset = useCallback(() => {
    setValue(initialValue);
    setError(null);
  }, [initialValue]);

  const replaceValue = useCallback(
    (val: string) => {
      // Función específica para reemplazar completamente el valor
      if (val.length > maxDigito) {
        val = val.substring(0, maxDigito);
      }

      setValue(val);

      if (val && !/^\d*$/.test(val)) {
        setError("Solo se permiten números");
        toast.error("Solo se permiten números");
      } else {
        setError(null);
        if (val.length === maxDigito && onMaxLength) {
          onMaxLength();
        }
      }
    },
    [maxDigito, onMaxLength]
  );

  const increment = useCallback(() => {
    const currentNum = parseInt(value) || 0;
    const maxValue = parseInt("9".repeat(maxDigito)); // Valor máximo según la cantidad de dígitos
    const newValue = Math.min(currentNum + 1, maxValue);
    const formattedValue = newValue.toString().padStart(value.length || 1, "0");
    // No trigger el cambio automático de input cuando se usa increment/decrement
    validate(formattedValue, false);
  }, [value, maxDigito, validate]);

  const decrement = useCallback(() => {
    const currentNum = parseInt(value) || 0;
    const newValue = Math.max(currentNum - 1, 0);
    const formattedValue = newValue.toString().padStart(value.length || 1, "0");
    // No trigger el cambio automático de input cuando se usa increment/decrement
    validate(formattedValue, false);
  }, [value, validate]);

  useEffect(() => {
    validate(value);
  }, [value, validate]);

  return {
    value,
    error,
    validate,
    clear,
    reset,
    replaceValue,
    increment,
    decrement,
  };
};

export default useInputValidation;
