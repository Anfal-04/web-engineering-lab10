import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: "Lab 10 - Accounts", description: "Register, log in and log out" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav aria-label="Main">
            <ul>
              <li><Link href="/" className="nav-link">Home</Link></li>
              <li><Link href="/register" className="nav-link">Register</Link></li>
              <li><Link href="/account" className="nav-link">My account</Link></li>
            </ul>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
