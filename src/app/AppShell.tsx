"use client";

import React, { useState, useEffect } from "react";
import { Header } from "../layout/Header";
import { useIsMobile } from "../hooks/use-mobile";
import { Footer } from "../layout/Footer";

const AppShell = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    setTheme(
      window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
    );
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };
  const isMobile = useIsMobile();
  return (
    <div className='flex flex-col min-h-screen w-full'>
      <div className='w-full flex flex-col'>
        <Header currentTheme={theme} toggleTheme={toggleTheme} />
        <div
          className={`flex flex-1 overflow-hidden justify-center bg-[hsl(var(--body-bg))] text-[hsl(var(--body-text))]`}
        >
          <div
            className={`${
              isMobile === "M" ? "w-11/12" : "w-full mt-[var(--header-height)]"
            }`}
          >
            <main className='flex py-4 overflow-y-auto justify-center'>
              {children}
            </main>
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShell;
