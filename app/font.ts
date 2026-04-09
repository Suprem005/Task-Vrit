import localFont from "next/font/local";

export const nohemi = localFont({
  src: [
    {
      path: "./fonts/Nohemi-Regular.ttf",
      weight: "400",
    },
    {
      path: "./fonts/Nohemi-Medium.ttf",
      weight: "500",
    },
    {
      path: "./fonts/Nohemi-Bold.ttf",
      weight: "700",
    },
  ],
});
