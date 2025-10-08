import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata = {
  title: "Specialist Maths & Physics Tutoring",
  description: "Private tutoring for IB, A-Level, and GCSE students",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
        <Navbar />

        {/* Keep the page content full-width so hero sections look great */}
        <main className="flex-grow">{children}</main>

        <Footer />
      </body>
    </html>
  );
}

