"use client";

import { useState } from "react";

const useTheme = () => {
  const [theme, setTheme] = useState("dark");

  // Toggle between dark and light theme
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  return {
    theme,
    toggleTheme,
  };
};

export default useTheme;




