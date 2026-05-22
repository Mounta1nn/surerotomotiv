import "./globals.css";
export const metadata = { title: "SÜRER OTOMOTİV", description: "Sahibinden galeri sistemi" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="tr"><body>{children}</body></html>;
}
