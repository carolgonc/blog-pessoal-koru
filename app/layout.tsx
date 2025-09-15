import './globals.css';
import Link from 'next/link';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body className="bg-[#9D8189] text-[#D8E2DC] font-sans antialiased flex flex-col min-h-screen">
        <header className="bg-[#FFCAD4] shadow-md p-4">
          <nav className="container mx-auto flex justify-between items-center">
            <Link href="/" className= "text-2xl font-serif text-[#450920]">
              Meu Blog Pessoal
            </Link>
            <div className="space-x-4">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                Home
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-900">
                Sobre
              </Link>
            </div>
          </nav>
        </header>
        <main className="container mx-auto p-4 flex-grow">{children}</main>
        <footer className="bg-[#450920] text-center p-4 mt-8">
          <p>&copy; {new Date().getFullYear()} Meu Blog Pessoal</p>
        </footer>
      </body>
    </html>
  );
}