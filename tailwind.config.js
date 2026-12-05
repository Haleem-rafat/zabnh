module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  important: true,
  theme: {
    screens: {
      sm: "640px",
      // => @media (min-width: 640px) { ... }

      md: "768px",
      // => @media (min-width: 768px) { ... }

      lg: "1326px",
      // => @media (min-width: 1025px) { ... }

      xl: "1280px",
      // => @media (min-width: 1280px) { ... }

      "2xl": "1536px",
      // => @media (min-width: 1536px) { ... }
    },
    fontFamily: {
      sans: ["ui-sans-serif", "system-ui"],
      serif: ["ui-serif", "Georgia"],
      mono: ["ui-monospace", "SFMono-Regular"],
      display: ["Oswald"],
      body: ["Almarai"],
    },
    extend: {
      colors: {
        backgroundGray: "#FCFCFC",
        maincolor: "#4B3869",
        mangtab: "#E9E9E97F",
        mangbo: "#E9E9E9",
        deltext: "#F67878",
        bordecole: "#878787",
        headtable: "#878787",
        formcolor: "#16498629",
        greenz: "#00B518",
        redz: "#F65454",
      },
    },
  },
  plugins: [require("tailwind-scrollbar-hide")],
};
