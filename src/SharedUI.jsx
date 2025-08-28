import React from "react";

export function Btn({ children, variant = "primary", ...props }) {
  const base = "px-4 py-2 rounded-xl text-sm font-medium transition cursor-pointer";
  const styles = {
    primary: "bg-fern text-white hover:bg-pine dark:bg-fern dark:hover:bg-emerald-700",
    secondary: "bg-beige text-pine hover:bg-fern/20 dark:bg-gray-700 dark:text-beige",
  };
  return (
    <button className={`${base} ${styles[variant]}`} {...props}>
      {children}
    </button>
  );
}

export function Field({ label, children }) {
  return (
    <label className="block text-sm text-pine dark:text-beige mb-2">
      {label}
      {children}
    </label>
  );
}

export function LogoMark({ className }) {
  return (
    <div className={`rounded-full bg-fern text-white flex items-center justify-center font-bold ${className}`}>
      F
    </div>
  );
}

export function BrandWord({ className }) {
  return <span className={`font-serif tracking-wide ${className}`}>FamilyTree</span>;
}
