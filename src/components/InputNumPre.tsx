import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useInputValidation from "./useInputValidation";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";

interface InputNumPreProps {
  label: string;
  maxDigito: number;
  defaulValues: string;
  onMaxLength?: () => void;
  onNavigateNext?: () => void;
  onNavigatePrev?: () => void;
  onChange?: (value: string) => void;
  onPaste?: (text: string, e: React.ClipboardEvent<HTMLInputElement>) => void; // 👈 nuevo
}

export interface InputNumPreHandle {
  value: string;
  clear: () => void;
  resetToDefault: () => void;
  focus: () => void;
  setValue: (value: string) => void;
}

export const InputNumPre = forwardRef<InputNumPreHandle, InputNumPreProps>(
  (
    {
      label,
      maxDigito,
      defaulValues,
      onMaxLength,
      onNavigateNext,
      onNavigatePrev,
      onChange,
      onPaste, // 👈 nuevo
    },
    ref
  ) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [isAutoFocused, setIsAutoFocused] = useState(false);

    const {
      value,
      error,
      validate,
      clear,
      reset,
      replaceValue,
      increment,
      decrement,
    } = useInputValidation(defaulValues, maxDigito, onMaxLength);

    useImperativeHandle(ref, () => ({
      value,
      clear: () => {
        clear();
      },
      resetToDefault: reset,
      focus: () => {
        setIsAutoFocused(true);
        inputRef.current?.focus();
      },
      setValue: (val: string) => {
        replaceValue(val);
      },
    }));

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;

      if (isAutoFocused && newValue !== value) {
        replaceValue(newValue);
        setIsAutoFocused(false);
      } else {
        validate(newValue);
      }

      if (onChange) onChange(newValue);
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
      const text = e.clipboardData.getData("text");
      if (onPaste) onPaste(text, e); // 👈 dejamos que el padre decida prevenir por longitud 30
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        increment();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        decrement();
      } else if (e.key === "Enter") {
        e.preventDefault();
        onNavigateNext?.();
      } else if (e.key === "ArrowRight") {
        const input = e.currentTarget;
        if (input.selectionStart === input.value.length) {
          e.preventDefault();
          onNavigateNext?.();
        }
      } else if (e.key === "ArrowLeft") {
        const input = e.currentTarget;
        if (input.selectionStart === 0) {
          e.preventDefault();
          onNavigatePrev?.();
        }
      }
    };

    const handleFocus = () => {
      if (!isAutoFocused) {
        setTimeout(() => {
          inputRef.current?.select();
        }, 0);
      }
    };

    return (
      <div className="flex flex-col items-center gap-1">
        <Label
          htmlFor={`input-num-pre-${label}`}
          className="text-xs text-center w-16"
        >
          {label}
        </Label>
        <Input
          id={`input-num-pre-${label}`}
          type="text"
          maxLength={maxDigito}
          value={value}
          onChange={handleChange}
          onPaste={handlePaste} // 👈 importante
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          className={`w-16 h-10 text-center border-2 rounded-md focus:border-blue-500 ${
            error ? "border-red-500" : "border-gray-300"
          }`}
          ref={inputRef}
        />
      </div>
    );
  }
);

InputNumPre.displayName = "InputNumPre";
