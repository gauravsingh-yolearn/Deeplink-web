import "./globals.css";
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <AuthProvider>
          <CartProvider>
            <nav className="navbar">
              <div className="nav-container">
                <h2>My Shop</h2>
                <div>
                  <Link href="/products">Products</Link>
                  <Link href="/cart">Cart</Link>
                  <Link href="/login">Login</Link>
                </div>
              </div>
            </nav>

            <main className="container">{children}</main>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
