/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["selector", "[data-theme='dark']"],
  content: ["./webviews/**/*.{tsx,jsx,js,ts}"],
  theme: {
    extend: {
      screens: {
        xs: "440px",
      },
      colors: {
        surface: {
          primary: "hsl(var(--surface-primary), <alpha-value>)",
          secondary: "hsl(var(--surface-secondary), <alpha-value>)",
          tertiary: "hsl(var(--surface-tertiary), <alpha-value>)",
          elevated: "hsl(var(--surface-elevated), <alpha-value>)",
          overlay: "hsl(var(--surface-overlay))",
        },

        text: {
          primary: "hsl(var(--text-primary), <alpha-value>)",
          muted: "hsl(var(--text-muted), <alpha-value>)",
          disabled: "hsl(var(--text-disabled), <alpha-value>)",
        },

        border: {
          primary: "hsl(var(--border-primary), <alpha-value>)",
          muted: "hsl(var(--border-muted), <alpha-value>)",
        },

        interactive: {
          primary: "hsl(var(--interactive-primary), <alpha-value>)",
          "primary-hover":
            "hsl(var(--interactive-primary-hover), <alpha-value>)",
          secondary: "hsl(var(--interactive-secondary), <alpha-value>)",
          "secondary-hover":
            "hsl(var(--interactive-secondary-hover), <alpha-value>)",
          "secondary-active":
            "hsl(var(--interactive-secondary-active), <alpha-value>)",
          disabled: "hsl(var(--interactive-disabled), <alpha-value>)",
        },

        feedback: {
          error: "hsl(var(--feedback-error), <alpha-value>)",
          warning: "hsl(var(--feedback-warning), <alpha-value>)",
          success: "hsl(var(--feedback-success), <alpha-value>)",
          info: "hsl(var(--feedback-info), <alpha-value>)",
        },

        selection: "hsl(var(--selection-background), <alpha-value>)",
      },
    },
  },
  plugins: [
    require("tailwind-scrollbar")({ nocompatible: true }),
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
  ],
};
