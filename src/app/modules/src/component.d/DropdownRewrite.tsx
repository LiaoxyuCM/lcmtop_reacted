// Drop-Down Selection Box based on LangSwitcher
// 基于 LangSwitcher 的重新封装
import { useState, useRef, type ReactNode } from 'react'
import "./lib/css/dropdown_rewrite.scss";

export default function DropdownRewrite(
  { children, choices, onChange, side="left" }:
  {
    children?: ReactNode,
    choices: (string|number|boolean)[],
    onChange: (index: number) => void,
    side?: ("left"|"right")
  }
) {
  const [open, setOpen] = useState<boolean>(false);
  const closeTimer = useRef<number | null>(null);
  const [choosenIdx, setChoosenIdx] = useState<number>(0);

  const handleEnter = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpen(true);
  };

  const handleLeave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  return (
    <div
      className="dropdown-switcher"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div
        className="dropdown-trigger ignore-button-default-style"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {children}
      </div>

      <div
        className={`dropdown-menu ${open ? "open" : ""} sided-${side}`}
        role="listbox"
      >
        {choices.map((choice, idx) => (
          <button
            key={idx}
            type="button"
            role="option"
            aria-selected={idx === choosenIdx}
            className={`dropdown-item ignore-button-default-style ${
              idx === choosenIdx ? "selected" : ""
            }`}
            onClick={() => {
              setChoosenIdx(idx);
              onChange(idx);
            }}
          >
            {String(choice)}
          </button>
        ))}
      </div>
    </div>
  );
}
