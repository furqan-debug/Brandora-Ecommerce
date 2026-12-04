import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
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
        {/* Upper Bowl & Architectural Spine */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M11.6 9.5H22C25.4 9.5 27.2 11.5 27.2 14.4C27.2 17.3 25.4 19.3 22 19.3H15.6V30.5H11.6V9.5ZM15.6 12.7V16.1H21.4C22.9 16.1 23.6 15.4 23.6 14.4C23.6 13.4 22.9 12.7 21.4 12.7H15.6Z"
          fill="#FFFFFF"
        />
        {/* Lower Dynamic Bowl */}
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
