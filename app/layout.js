import "./globals.css";

export const metadata = {
  title: "SecureLock UAE",
  description: "Premium Smart Security for Modern Homes",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}