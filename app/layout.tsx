
// @ts-ignore

import "./styles/globals.css";
import Head from "next/head";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Head>
        <title>Scrapflix</title>
        {/* Puedes cambiar el título dinámicamente desde cada página usando el componente Head */}
      </Head>
      <body>
        {/* Aquí podrías agregar un tab de fuente si lo necesitas */}
        {children}
      </body>
    </html>
  );
}
