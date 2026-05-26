import plugin from "tailwindcss/plugin";

export default plugin(function ({ addUtilities }) {
  addUtilities(
    {
      ".rotate-y-180": {
        transform: "rotateY(180deg)",
      },
      ".rotate-y-neg-180": {
        transform: "rotateY(-180deg)",
      },
    },
    { variants: ["responsive"] }
  );
});
