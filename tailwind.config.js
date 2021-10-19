module.exports = {
  // @see https://tailwindcss.com/docs/upcoming-changes
  future: {
    removeDeprecatedGapUtilities: true,
    purgeLayersByDefault: true,
  },
  purge: ["./src/**/*.js", "./pages/**/*.js"],
  theme: {
    extend: {
      backgroundImage: (theme) => ({
        "img-green-vawes": "url('/green-bg.jpg')",
        "img-dark-vawes": "url('/gray-bg.png')",
        "img-dark-vawes-2": "url('/gray-bg-2.png')",
      }),
      transitionProperty: {
        height: "height",
        spacing: "margin, padding",
      },
      colors: {
        "na-green": {
          "light-lighter": "#f8fcf0",
          light: "#e3f8c0",
          "light-darker-1": "#aecf7b",
          dark: "#4f750e",
          "dark-darker-1": "#35510a",
        },
        "na-gray": {
          light: "#f5f5f3",
          "light-2": "#e8e8e6",
          medium: "#e1e3e8",
          dark: "#2c2d31",
        },
      },
      fontSize: {
        footer: ".8rem",
      },
      boxShadow: {
        "lg-top": "0px -24px 50px 5px rgba(0,0,0,0.45)",
      },
    },
  },
  variants: {
    extend: {
      display: ["group-hover"],
      rotate: ["group-hover"],
      borderWidth: ["hover"],
      borderWidth: ["last"],
    },
  },
  plugins: [require("tailwindcss"), require("precss"), require("autoprefixer")],
};
