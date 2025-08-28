// " use client";
// import { useThemeStore } from "@/store/useThemeStore";
// import React from "react";

// const ThemeToggle = () => {
//   const themes = useThemeStore((state) => state.darkMode);
//   const toggleTheme = useThemeStore((state) => state.toggleTheme);

//   return (
//     <button onClick={toggleTheme} className=" p-[8px] rounded ">
//       {themes ? "☀️" : "🌙"}
//     </button>
//   );
// };

// export default ThemeToggle;

"use client";
import { useThemeStore } from "@/store/useThemeStore";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded bg-[var(--primary)] text-[var(--foreground)]"
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}
