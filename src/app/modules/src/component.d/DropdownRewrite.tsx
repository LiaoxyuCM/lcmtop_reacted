// Drop-Down Selection Box based on LangSwitcher
// 基于 LangSwitcher 的重新封装
import { useState, useRef, type ReactNode } from 'react';
import Icons from '../icons.tsx';
import "./lib/css/dropdown_rewrite.scss";

interface FilteredChoicesProps {
  choice: string;
  idx: number;
  searchMatched: boolean;
}

export default function DropdownRewrite(
  { children, choices, onChange, showSearch=true, searchPlaceholder="Search...", side="left" }:
  {
    children?: ReactNode,
    choices: (string|number|boolean)[],
    onChange?: (index: number) => void,
    showSearch?: boolean,
    searchPlaceholder?: string,
    side?: ("left"|"right")
  }
) {
  const [open, setOpen] = useState<boolean>(false);
  const closeTimer = useRef<number | null>(null);
  const [choosenIdx, setChoosenIdx] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const choicesListRef = useRef<HTMLDivElement>(null);
  const filteredChoices: FilteredChoicesProps[] = choices.map((choice, idx) => (
    { choice: String(choice), idx, searchMatched: String(choice).toLowerCase().includes(searchTerm.trim().toLowerCase()) }
  ));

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
      >
        {showSearch && (
          <div className="dropdown-controls">
            <input
              type="search"
              className="dropdown-search"
              aria-label="Search options"
              placeholder={searchPlaceholder}
              value={searchTerm}
              style={{width: showBackToTop ? "calc(100% - 50.1px)":"100%"}}
              onChange={(event) => {
                setSearchTerm(event.target.value);
                if (choicesListRef.current) {
                  choicesListRef.current.scrollTop = 0;
                }
                setShowBackToTop(false);
              }}
            />
            <button
              type="button"
              className="dropdown-back-to-top ignore-button-default-style"
              disabled={!showBackToTop}
              onClick={() => {
                choicesListRef.current?.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <Icons.ArrowUp />
            </button>
          </div>
        )}
        <div
          ref={choicesListRef}
          className={`dropdown-options ${showSearch ? "has-controls" : ""}`}
          role="listbox"
          onScroll={(event) => setShowBackToTop(event.currentTarget.scrollTop > 0)}
        >
          {filteredChoices.map(({choice, idx, searchMatched}: FilteredChoicesProps) => (
            <button
              key={idx}
              type="button"
              role="option"
              aria-selected={idx === choosenIdx}
              className={`dropdown-item ignore-button-default-style ${
                idx === choosenIdx ? "selected" : ""
              }`}
              style={{
                display: searchMatched ? "" : "none"
              }}
              onClick={() => {
                setChoosenIdx(idx);
                onChange?.(idx);
              }}
            >
              {String(choice)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
