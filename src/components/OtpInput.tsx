import React, { useEffect, useRef, useState } from "react";

type Props = {
  length?: number;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  autoFocus?: boolean;
  placeholder?: string;
  resendSeconds?: number; // seconds before resend is enabled
};

export default function OtpInput({
  length = 6,
  onChange,
  onComplete,
  autoFocus = true,
  placeholder = "•",
}: Props) {
  const [values, setValues] = useState<string[]>(() => Array(length).fill(""));
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  // callbacks when value changes
  useEffect(() => {
    const val = values.join("");
    onChange?.(val);
    if (val.length === length && !values.includes("")) {
      onComplete?.(val);
    }
  }, [values, length, onChange, onComplete]);

  // focus first empty on mount
  useEffect(() => {
    if (autoFocus) {
      const firstEmpty = values.findIndex((v) => v === "");
      const idx = firstEmpty === -1 ? length - 1 : firstEmpty;
      inputsRef.current[idx]?.focus();
      inputsRef.current[idx]?.select();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    idx: number,
  ) => {
    const raw = e.target.value;
    // accept only digits
    const char = raw.replace(/[^0-9]/g, "").slice(0, 1);
    if (!char) return;
    setValues((prev) => {
      const next = [...prev];
      next[idx] = char;
      return next;
    });
    // move focus to next
    const nextIdx = idx + 1;
    if (nextIdx < length) inputsRef.current[nextIdx]?.focus();
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    idx: number,
  ) => {
    const key = e.key;
    if (key === "Backspace") {
      e.preventDefault();
      setValues((prev) => {
        const next = [...prev];
        if (next[idx]) {
          next[idx] = "";
          return next;
        }
        // if current empty, jump back and clear previous
        const prevIdx = idx - 1;
        if (prevIdx >= 0) {
          next[prevIdx] = "";
          inputsRef.current[prevIdx]?.focus();
        }
        return next;
      });
    } else if (key === "ArrowLeft") {
      inputsRef.current[Math.max(0, idx - 1)]?.focus();
    } else if (key === "ArrowRight") {
      inputsRef.current[Math.min(length - 1, idx + 1)]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/[^0-9]/g, "");
    if (!pasted) return;
    const chars = pasted.slice(0, length).split("");
    setValues((prev) => {
      const next = [...prev];
      for (let i = 0; i < chars.length; i++) {
        next[i] = chars[i];
      }
      return next;
    });
    const lastFilled = Math.min(chars.length - 1, length - 1);
    inputsRef.current[lastFilled]?.focus();
  };

  return (
    <div className="w-full max-w-md">
      <div className="flex gap-2 justify-center">
        {Array.from({ length }).map((_, i) => (
          <input
            key={i}
            ref={(el) => (inputsRef.current[i] = el)}
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={values[i]}
            onChange={(e) => handleChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            onPaste={handlePaste}
            aria-label={`OTP digit ${i + 1}`}
            className={
              "w-12 h-12 text-center text-xl rounded-lg shadow-sm border focus:outline-none focus:ring-2 focus:ring-offset-1 " +
              "focus:ring-indigo-500 bg-white"
            }
            style={{ WebkitAppearance: "none" }}
            placeholder={placeholder}
          />
        ))}
      </div>
    </div>
  );
}
