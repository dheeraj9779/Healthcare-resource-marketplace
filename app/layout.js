import "@fontsource/lexend/400.css";
import "@fontsource/lexend/500.css";
import "@fontsource/lexend/600.css";
import "./globals.css";
import { DemoProvider } from "@/lib/store";

export const metadata = {
  title: "Plumbline: diagnostic equipment and specialists for your clinic",
  description: "Clickable demo of the healthcare resource marketplace.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><DemoProvider>{children}</DemoProvider></body>
    </html>
  );
}
