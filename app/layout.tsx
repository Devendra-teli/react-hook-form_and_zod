"use client";
import "./globals.css";
import { useRouter } from "next/navigation";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  return (
    <html lang="en">
      <body>
        <div className="text-center flex gap-3 m-3 justify-center">
          <span className="cursor-pointer bg-blue-200 border rounded-lg px-3 py-1" onClick={()=> router.push("/pages/day-1")}>Day 1</span>
          <span className="cursor-pointer bg-blue-200 border rounded-lg px-3 py-1" onClick={()=> router.push("/pages/day-2")}>Day 2</span>
        </div>
        {children}
      </body>
    </html>
  );
}
