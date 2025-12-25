import Link from "next/link";
import { Search, ShoppingCart, Menu, User } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-erka-orange text-white p-2 rounded font-bold text-2xl tracking-tighter">
            ERKA
          </div>
        </Link>

        {/* Search Bar - Hidden on mobile */}
        <div className="hidden md:flex flex-1 max-w-xl relative">
          <input
            type="text"
            placeholder="Ürün veya kategori ara..."
            className="w-full h-12 pl-4 pr-12 rounded-lg border border-gray-300 focus:outline-none focus:border-erka-orange focus:ring-1 focus:ring-erka-orange"
          />
          <button className="absolute right-0 top-0 h-12 w-12 bg-erka-orange text-white rounded-r-lg flex items-center justify-center hover:bg-orange-700 transition-colors">
            <Search size={20} />
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 font-medium text-gray-700">
          <Link href="#" className="hover:text-erka-orange transition-colors">
            Çimento
          </Link>
          <Link href="#" className="hover:text-erka-orange transition-colors">
            Yalıtım
          </Link>
          <Link href="#" className="hover:text-erka-orange transition-colors">
            Boya
          </Link>
          <Link href="#" className="hover:text-erka-orange transition-colors">
            Hırdavat
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 hover:text-erka-orange transition-colors">
            <User size={24} />
            <span className="hidden sm:inline text-sm font-medium">
              Giriş / Üye Ol
            </span>
          </button>

          <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ShoppingCart size={24} />
            <span className="absolute top-0 right-0 bg-erka-orange text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
              0
            </span>
          </button>

          <button className="lg:hidden p-2 hover:bg-gray-100 rounded-full">
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Search Bar - Visible only on mobile */}
      <div className="md:hidden px-4 pb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Ara..."
            className="w-full h-10 pl-4 pr-10 rounded-lg border border-gray-300 focus:outline-none focus:border-erka-orange"
          />
          <button className="absolute right-0 top-0 h-10 w-10 text-gray-500 flex items-center justify-center">
            <Search size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
