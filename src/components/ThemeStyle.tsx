"use client";

import React, { useEffect } from "react";

interface ThemeProps {
  primaryColor?: string;
  primaryDarkColor?: string;
  accentColor?: string;
  defaultMode?: "light" | "dark" | "system";
}

export default function ThemeStyle({
  primaryColor = "#0F3D2E",
  primaryDarkColor = "#0A291E",
  accentColor = "#C5A059",
  defaultMode = "light",
}: ThemeProps) {
  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme_mode");
      if (saved === "dark") {
        document.documentElement.classList.add("dark");
      } else if (saved === "light") {
        document.documentElement.classList.remove("dark");
      } else if (defaultMode === "dark") {
        document.documentElement.classList.add("dark");
      } else if (defaultMode === "system") {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        if (prefersDark) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      } else {
        document.documentElement.classList.remove("dark");
      }
    } catch {
      // Ignore localStorage access issues
    }
  }, [defaultMode]);

  const customCss = `
    :root {
      --color-brand-green: ${primaryColor};
      --color-brand-green-dark: ${primaryDarkColor};
      --color-brand-gold: ${accentColor};
    }

    /* Background overrides for primary brand colors */
    .bg-\\[\\#0F3D2E\\] { background-color: ${primaryColor} !important; }
    .bg-\\[\\#0F3D2E\\]\\/95 { background-color: ${primaryColor} !important; }
    .border-\\[\\#0F3D2E\\] { border-color: ${primaryColor} !important; }
    .hover\\:bg-\\[\\#0F3D2E\\]:hover { background-color: ${primaryColor} !important; }
    .focus-visible\\:ring-\\[\\#0F3D2E\\]:focus-visible { --tw-ring-color: ${primaryColor} !important; }

    .bg-\\[\\#0A291E\\],
    .bg-\\[\\#0A291E\\]\\/95,
    .bg-\\[\\#0A291E\\]\\/90,
    .bg-\\[\\#0A291E\\]\\/85 { background-color: ${primaryDarkColor} !important; }
    .border-\\[\\#0A291E\\] { border-color: ${primaryDarkColor} !important; }
    .hover\\:bg-\\[\\#0A291E\\]:hover { background-color: ${primaryDarkColor} !important; }

    /* Typography: In Light Mode, apply dominant primary and dark brand colors */
    html:not(.dark) .text-\\[\\#0F3D2E\\] { color: ${primaryColor} !important; }
    html:not(.dark) .text-\\[\\#0A291E\\] { color: ${primaryDarkColor} !important; }
    html:not(.dark) .hover\\:text-\\[\\#0F3D2E\\]:hover { color: ${primaryColor} !important; }

    /* Active Buttons & Elements with Primary Background MUST always have Pure White Text */
    button.bg-\\[\\#0F3D2E\\],
    button.bg-\\[\\#0F3D2E\\] *,
    button.bg-\\[\\#0A291E\\],
    button.bg-\\[\\#0A291E\\] *,
    a.bg-\\[\\#0F3D2E\\],
    a.bg-\\[\\#0F3D2E\\] *,
    a.bg-\\[\\#0A291E\\],
    a.bg-\\[\\#0A291E\\] * {
      color: #FFFFFF !important;
    }

    /* Typography: In Dark Mode, ALL colored headlines, brand texts, and card titles become crisp WHITE (#FFFFFF) with maintained contrast */
    html.dark .text-\\[\\#0F3D2E\\],
    html.dark .text-\\[\\#0A291E\\],
    html.dark h1,
    html.dark h2,
    html.dark h3,
    html.dark h4,
    html.dark h5,
    html.dark h6 {
      color: #FFFFFF !important;
    }
    html.dark .hover\\:text-\\[\\#0F3D2E\\]:hover {
      color: #C5A059 !important;
    }

    /* Override Dynamic Accent Gold Color */
    .bg-\\[\\#C5A059\\] { background-color: ${accentColor} !important; }
    .text-\\[\\#C5A059\\] { color: ${accentColor} !important; }
    .border-\\[\\#C5A059\\] { border-color: ${accentColor} !important; }
    .hover\\:text-\\[\\#C5A059\\]:hover { color: ${accentColor} !important; }
    .hover\\:border-\\[\\#C5A059\\]:hover { border-color: ${accentColor} !important; }
    .focus-visible\\:ring-\\[\\#C5A059\\]:focus-visible { --tw-ring-color: ${accentColor} !important; }
  `;

  return <style dangerouslySetInnerHTML={{ __html: customCss }} />;
}
