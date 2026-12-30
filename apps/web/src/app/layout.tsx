import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wasi Alquileres",
  description: "Gestión de alquileres para propietarios, inquilinos y gestores",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
