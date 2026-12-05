import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

/**
 * Previous logo kept saved until user confirms the new logo.
 */
export function BrandLogoPrevious({
  variant = "light",
  size = "md",
}: BrandLogoProps) {
  const isDark = variant === "dark";
  const iconSize = size === "sm" ? "h-8 w-8" : "h-9 w-9 sm:h-10 sm:w-10";

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0 transition-transform duration-200 group-hover:scale-[1.03]`}
        aria-hidden="true"
      >
        <rect
          width="40"
          height="40"
          rx="11"
          fill={isDark ? "#202938" : "#07152F"}
        />
        <rect
          x="0.75"
          y="0.75"
          width="38.5"
          height="38.5"
          rx="10.25"
          stroke={isDark ? "#C8F500" : "#202938"}
          strokeOpacity={isDark ? "0.45" : "0.6"}
          strokeWidth="1.5"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M11.6 9.5H22C25.4 9.5 27.2 11.5 27.2 14.4C27.2 17.3 25.4 19.3 22 19.3H15.6V30.5H11.6V9.5ZM15.6 12.7V16.1H21.4C22.9 16.1 23.6 15.4 23.6 14.4C23.6 13.4 22.9 12.7 21.4 12.7H15.6Z"
          fill="#FFFFFF"
        />
        <path
          d="M16.6 20.3H22.8C26.4 20.3 28.4 22.3 28.4 25.4C28.4 28.5 26.4 30.5 22.8 30.5H16.6V27.3H22.1C23.8 27.3 24.7 26.55 24.7 25.4C24.7 24.25 23.8 23.5 22.1 23.5H16.6V20.3Z"
          fill="#C8F500"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[17px] font-extrabold tracking-[-0.03em] sm:text-[20px] ${
            isDark ? "text-white" : "text-[#07152F]"
          }`}
        >
          Brandora
        </span>
        <span className="mt-1 flex items-center gap-1.5">
          <span className="h-[2.5px] w-3 rounded-full bg-[#C8F500]" />
          <span
            className={`text-[9px] font-bold uppercase tracking-[0.24em] sm:text-[9.5px] ${
              isDark ? "text-[#F3F5F8]/80" : "text-[#202938]/75"
            }`}
          >
            Ecommerce
          </span>
        </span>
      </span>
    </span>
  );
}

export function BrandLogo({
  variant = "light",
  size = "md",
}: BrandLogoProps) {
  const isDark = variant === "dark";
  const iconSize = size === "sm" ? "h-8 w-8" : "h-9 w-9 sm:h-10 sm:w-10";

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0 transition-transform duration-200 group-hover:scale-[1.04]`}
        aria-hidden="true"
      >
        {/* Sculptural Open Geometric B */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M6.5 8.5C6.5 6.84 7.84 5.5 9.5 5.5H21.2C26.4 5.5 29.5 8.4 29.5 12.8C29.5 15.8 27.8 18.0 25.1 19.0C28.8 19.9 31.2 22.8 31.2 26.6C31.2 31.4 27.6 34.5 21.8 34.5H9.5C7.84 34.5 6.5 33.16 6.5 31.5V8.5ZM13 10.7V16.6H20.3C22.4 16.6 23.6 15.4 23.6 13.65C23.6 11.9 22.4 10.7 20.3 10.7H13ZM13 21.9V29.3H21.2C23.6 29.3 25.0 27.95 25.0 25.6C25.0 23.25 23.6 21.9 21.2 21.9H13Z"
          fill={isDark ? "#FFFFFF" : "#07152F"}
        />
        {/* Dynamic Lime Accent Tab & Aura Spark */}
        <rect
          x="15.5"
          y="23.9"
          width="7.2"
          height="3.4"
          rx="1.7"
          fill="#C8F500"
        />
        <circle
          cx="34"
          cy="8"
          r="3.6"
          fill="#C8F500"
          stroke={isDark ? "#07152F" : "#FFFFFF"}
          strokeWidth="1.5"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="flex items-baseline gap-1">
          <span
            className={`font-heading text-[18px] font-extrabold tracking-[-0.04em] sm:text-[21px] ${
              isDark ? "text-white" : "text-[#07152F]"
            }`}
          >
            Brandora
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#C8F500]" />
        </span>
        <span
          className={`mt-1 text-[9px] font-bold uppercase tracking-[0.26em] sm:text-[9.5px] ${
            isDark ? "text-[#F3F5F8]/70" : "text-[#202938]/65"
          }`}
        >
          Ecommerce
        </span>
      </span>
    </span>
  );
}
