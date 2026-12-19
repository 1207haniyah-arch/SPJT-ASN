import type { Metadata } from "next";
import { Plus_Jakarta_Sans, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import { createClient } from "@/lib/supabase/server";

// Display face utk judul/heading, body face utk teks & angka tabel — dipilih
// khusus, bukan default system font, supaya tampilan tidak terasa generik.
const display = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display" });
const body = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "SPJT Kendaraan ASN",
  description: "Monitoring kepatuhan pembayaran PKB kendaraan ASN",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body>
        <div className="flex">
          <Sidebar isAdmin={!!user} />
          <div className="flex-1 min-h-screen flex flex-col">
            <Topbar />
            <main className="flex-1 p-6 max-w-6xl mx-auto w-full">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
