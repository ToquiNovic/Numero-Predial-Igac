import { toast } from "sonner";
import { InputNumPre, type InputNumPreHandle } from "./InputNumPre";
import { useEffect, useRef } from "react";

const segmentos = [
  { label: "DPTO", value: "18", maxLength: 2 },
  { label: "MPIO", value: "150", maxLength: 3 },
  { label: "ZONA", value: "", maxLength: 2 },
  { label: "SECTOR", value: "", maxLength: 2 },
  { label: "COMUNA", value: "00", maxLength: 2 },
  { label: "BARRIO", value: "00", maxLength: 2 },
  { label: "VEREDA/MZ", value: "", maxLength: 4 },
  { label: "TERRENO", value: "", maxLength: 4 },
  { label: "COND.", value: "", maxLength: 1 },
  { label: "EDIFICIO", value: "00", maxLength: 2 },
  { label: "PISO", value: "00", maxLength: 2 },
  { label: "UNIDAD", value: "0000", maxLength: 4 },
];

export const NumeroPredialForm = ({
  validateTrigger,
  setValidateTrigger,
  clearTrigger,
  setClearTrigger,
}: {
  validateTrigger: boolean;
  setValidateTrigger: (value: boolean) => void;
  clearTrigger: boolean;
  setClearTrigger: (value: boolean) => void;
}) => {
  const inputRefs = useRef<(InputNumPreHandle | null)[]>([]);

  const handleNavigateNext = (currentIndex: number) => {
    const nextIndex = currentIndex + 1;
    if (nextIndex < inputRefs.current.length) {
      inputRefs.current[nextIndex]?.focus();
    }
  };

  const handleNavigatePrev = (currentIndex: number) => {
    const prevIndex = currentIndex - 1;
    if (prevIndex >= 0) {
      inputRefs.current[prevIndex]?.focus();
    }
  };

  const handleMaxLength = (currentIndex: number) => {
    const nextIndex = currentIndex + 1;
    if (nextIndex < inputRefs.current.length) {
      setTimeout(() => {
        inputRefs.current[nextIndex]?.focus();
      }, 0);
    }
  };

  // repartir en campos
  const distribuirPredial = (digits: string) => {
    let cursor = 0;
    segmentos.forEach((seg, index) => {
      const part = digits.slice(cursor, cursor + seg.maxLength);
      cursor += seg.maxLength;
      inputRefs.current[index]?.setValue(part);
    });
  };

  // si pegan el predial completo en el primer input
  const handleFirstInputPaste = (
    text: string,
    e: React.ClipboardEvent<HTMLInputElement>
  ) => {
    const digits = (text || "").replace(/\D/g, "");
    if (digits.length === 30) {
      e.preventDefault(); // 👈 evita que el input 1 meta solo 2 dígitos
      distribuirPredial(digits);
      toast.success("Número predial descompuesto en los campos.");
      // opcional: enfocar el siguiente campo después de pegar
      inputRefs.current[1]?.focus();
    }
  };

  // (opcional) si alguien escribe el 30 completo en el primer input por código
  const handleFirstInputChange = (value: string) => {
    const digits = value.replace(/\D/g, "");
    if (digits.length === 30) {
      distribuirPredial(digits);
      toast.success("Número predial descompuesto en los campos.");
    }
  };

  useEffect(() => {
    if (validateTrigger) {
      if (clearTrigger) {
        inputRefs.current.forEach((inputRef) => {
          inputRef?.clear();
        });
        inputRefs.current[0]?.focus();
        toast.success("Todos los campos han sido limpiados");
        setClearTrigger(false);
        setValidateTrigger(false);
        return;
      }

      const values = inputRefs.current
        .map((inputRef) => inputRef?.value || "")
        .join("");

      let hasErrors = false;

      if (values.length !== 30) {
        toast.error("El número predial debe tener exactamente 30 dígitos");
        hasErrors = true;
      } else {
        inputRefs.current.forEach((inputRef, index) => {
          if (inputRef) {
            const value = inputRef.value;
            const maxLength = segmentos[index].maxLength;
            if (value.length > maxLength) {
              toast.error(
                `Máximo ${maxLength} dígitos en ${segmentos[index].label}`
              );
              hasErrors = true;
            } else if (value && !/^\d*$/.test(value)) {
              toast.error(`Solo números en ${segmentos[index].label}`);
              hasErrors = true;
            }
          }
        });
      }

      if (!hasErrors) {
        navigator.clipboard
          .writeText(values)
          .then(() =>
            toast.success("Número copiado al portapapeles: " + values)
          )
          .catch(() => toast.error("Error al copiar al portapapeles"));
      }

      setValidateTrigger(false);
    }
  }, [validateTrigger, setValidateTrigger, clearTrigger, setClearTrigger]);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 p-2">
      {segmentos.map(({ label, value, maxLength }, index) => (
        <InputNumPre
          key={label}
          label={label}
          maxDigito={maxLength}
          defaulValues={value}
          onMaxLength={() => handleMaxLength(index)}
          onNavigateNext={() => handleNavigateNext(index)}
          onNavigatePrev={() => handleNavigatePrev(index)}
          onChange={index === 0 ? handleFirstInputChange : undefined}
          onPaste={index === 0 ? handleFirstInputPaste : undefined}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
        />
      ))}
    </div>
  );
};
