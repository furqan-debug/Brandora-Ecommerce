"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface DropdownOption<T extends string> {
  value: T;
  label: string;
  badge?: string | number;
}

interface SelectDropdownProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: DropdownOption<T>[];
  ariaLabel: string;
  icon?: React.ReactNode;
  className?: string;
  align?: "left" | "right";
}

export function SelectDropdown<T extends string>({
  value,
  onChange,
  options,
  ariaLabel,
  icon,
  className = "",
  align = "left",
}: SelectDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  const selectedOption =
    options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        const idx = options.findIndex((o) => o.value === value);
        setActiveIndex(idx >= 0 ? idx : 0);
      }
      return next;
    });
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        const idx = options.findIndex((o) => o.value === value);
        setActiveIndex(idx >= 0 ? idx : 0);
        setOpen(true);
        return;
      }
      setActiveIndex((prev) => {
        if (e.key === "ArrowDown") {
          return (prev + 1) % options.length;
        }
        return (prev - 1 + options.length) % options.length;
      });
    } else if (e.key === "Enter" || e.key === " ") {
      if (open && activeIndex >= 0 && options[activeIndex]) {
        e.preventDefault();
        onChange(options[activeIndex].value);
        setOpen(false);
      }
    }
  };

  const handleSelect = (optValue: T) => {
    onChange(optValue);
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={handleToggle}
        onKeyDown={handleTriggerKeyDown}
        className={`group flex w-full items-center justify-between gap-2.5 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-150 sm:w-auto sm:min-w-[190px] ${
          open
            ? "border-[#07152F] bg-white text-[#07152F] ring-2 ring-[#07152F]/10"
            : "border-[#D5DBE3] bg-[#F3F5F8] text-[#07152F] hover:border-[#07152F]/55 hover:bg-white"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2">
          {icon && (
            <span className="shrink-0 text-[#07152F] transition-colors">
              {icon}
            </span>
          )}
          <span className="truncate">{selectedOption?.label}</span>
          {selectedOption?.badge !== undefined && (
            <span className="shrink-0 rounded-full bg-[#07152F] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[#C8F500]">
              {selectedOption.badge}
            </span>
          )}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#202938]/70 transition-transform duration-200 group-hover:text-[#07152F] ${
            open ? "rotate-180 text-[#07152F]" : ""
          }`}
        />
      </button>

      {/* Dropdown Popover */}
      <div
        id={listboxId}
        role="listbox"
        aria-label={ariaLabel}
        aria-hidden={!open}
        className={`absolute top-full z-50 mt-2 w-full min-w-[230px] origin-top rounded-2xl border border-[#E2E6ED] bg-white p-1.5 shadow-[0_18px_40px_rgba(7,21,47,0.14)] transition-[opacity,transform] duration-150 ease-out sm:w-max sm:max-w-[280px] ${
          align === "right" ? "left-0 sm:left-auto sm:right-0" : "left-0"
        } ${
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-1.5 scale-95 opacity-0"
        }`}
      >
        <div className="max-h-72 space-y-0.5 overflow-y-auto pr-0.5">
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isHighlighted = open && idx === activeIndex;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                tabIndex={open ? 0 : -1}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => handleSelect(opt.value)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  isSelected
                    ? "bg-[#07152F] font-semibold text-white"
                    : isHighlighted
                      ? "bg-[#F3F5F8] text-[#07152F]"
                      : "text-[#202938] hover:bg-[#F3F5F8] hover:text-[#07152F]"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Check
                    className={`h-3.5 w-3.5 shrink-0 text-[#C8F500] transition-opacity ${
                      isSelected ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span className="truncate">{opt.label}</span>
                </span>
                {opt.badge !== undefined && (
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                      isSelected
                        ? "bg-[#202938] text-[#C8F500]"
                        : "bg-[#F3F5F8] text-[#202938]"
                    }`}
                  >
                    {opt.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
